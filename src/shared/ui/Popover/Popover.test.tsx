import { afterEach, describe, expect, it } from "vitest"

import Popover from "./Popover"

import { cleanup, fireEvent, render, screen } from "@testing-library/react"

afterEach(cleanup)

function renderPopover() {
  render(
    <Popover label="Помощь" trigger="?">
      <span>Подсказка</span>
    </Popover>,
  )
  return screen.getByRole("button", { name: "Помощь" })
}

describe("Popover", () => {
  it("links the button to the tooltip only while expanded", () => {
    const button = renderPopover()
    expect(button).toHaveAttribute("aria-expanded", "false")
    expect(screen.queryByRole("tooltip")).toBeNull()

    fireEvent.click(button, { detail: 0 })
    const panel = screen.getByRole("tooltip")
    expect(panel.parentElement).toBe(document.body)
    expect(button).toHaveAttribute("aria-expanded", "true")
    expect(button).toHaveAttribute("aria-describedby", panel.id)
    expect(button).toHaveAccessibleDescription("Подсказка")

    fireEvent.click(button, { detail: 0 })
    expect(button).toHaveAttribute("aria-expanded", "false")
    expect(button).not.toHaveAttribute("aria-describedby")
    expect(panel).toHaveAttribute("aria-hidden", "true")
  })

  it("keeps the tooltip inside an open dialog", () => {
    render(
      <dialog open>
        <Popover label="Помощь" trigger="?">
          Подсказка
        </Popover>
      </dialog>,
    )
    fireEvent.click(screen.getByRole("button"))
    expect(screen.getByRole("dialog")).toContainElement(
      screen.getByRole("tooltip"),
    )
  })

  it("opens on mouse hover and closes on leave", () => {
    const button = renderPopover()
    fireEvent.pointerEnter(button, { pointerType: "mouse" })
    fireEvent.click(button, { detail: 1 })
    expect(screen.getByRole("tooltip")).toBeInTheDocument()
    fireEvent.pointerLeave(button, { pointerType: "mouse" })
    expect(screen.queryByRole("tooltip")).toBeNull()
  })

  it.each(["touch", "pen"])("toggles once per %s tap", (pointerType) => {
    const button = renderPopover()
    fireEvent.pointerEnter(button, { pointerType })
    expect(screen.queryByRole("tooltip")).toBeNull()
    const tap = () => {
      fireEvent.pointerUp(button, { pointerType })
      fireEvent.click(button, { detail: 1 })
      fireEvent.pointerLeave(button, { pointerType })
    }
    tap()
    expect(screen.getByRole("tooltip")).toBeInTheDocument()
    tap()
    expect(screen.queryByRole("tooltip")).toBeNull()
  })

  it("ignores internal interactions and unrelated keys", () => {
    const button = renderPopover()
    fireEvent.click(button)
    const content = screen.getByText("Подсказка")
    fireEvent.pointerDown(button)
    fireEvent.pointerDown(content)
    fireEvent.scroll(content)
    fireEvent.keyDown(button, { key: "ArrowDown" })
    expect(screen.getByRole("tooltip")).toBeInTheDocument()
  })

  it.each([
    [
      "Escape",
      (button: HTMLElement) => fireEvent.keyDown(button, { key: "Escape" }),
    ],
    ["blur", (button: HTMLElement) => fireEvent.blur(button)],
    ["outside press", () => fireEvent.pointerDown(document.body)],
    ["outside scroll", () => fireEvent.scroll(document.body)],
    ["resize", () => fireEvent.resize(window)],
  ] as const)("closes on %s", (_, dismiss) => {
    const button = renderPopover()
    fireEvent.click(button)
    expect(screen.getByRole("tooltip")).toBeInTheDocument()
    dismiss(button)
    expect(screen.queryByRole("tooltip")).toBeNull()
  })
})
