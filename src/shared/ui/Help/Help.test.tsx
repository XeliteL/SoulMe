import { afterEach, expect, it, vi } from "vitest"

import Help from "./Help"

import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

it.each([
  { placement: "bottom", buttonTop: 20, expectedTop: 48 },
  { placement: "top", buttonTop: 20, expectedTop: 48 },
  {
    placement: "bottom",
    buttonTop: window.innerHeight - 30,
    expectedTop: window.innerHeight - 80,
  },
] as const)(
  "positions the tooltip for button at $buttonTop with preferred placement $placement",
  async ({ placement, buttonTop, expectedTop }) => {
    vi.spyOn(document.documentElement, "clientWidth", "get").mockReturnValue(
      360,
    )
    vi.spyOn(
      HTMLSpanElement.prototype,
      "getBoundingClientRect",
    ).mockReturnValue(new DOMRect(0, 0, 120, 40))
    const user = userEvent.setup()
    const { container } = render(
      <Help
        label="Пояснение"
        placement={placement}
        variant="solo"
        text="Текст подсказки"
      />,
    )
    const button = screen.getByRole("button", { name: "Пояснение" })
    vi.spyOn(button, "getBoundingClientRect").mockReturnValue(
      new DOMRect(100, buttonTop, 20, 18),
    )

    expect(button).toHaveAttribute("aria-expanded", "false")
    expect(screen.queryByText("Текст подсказки")).not.toBeInTheDocument()
    await user.hover(button)

    const panel = screen.getByRole("tooltip")
    expect(panel).toHaveTextContent("Текст подсказки")
    expect(container).toContainElement(button)
    expect(panel.parentElement).toBe(document.body)
    expect(panel).toHaveStyle({ left: "50px", top: `${expectedTop}px` })
    expect(panel).toHaveAttribute("aria-hidden", "false")
    expect(button).toHaveAttribute("aria-expanded", "true")

    await user.unhover(button)
    expect(panel).toHaveAttribute("aria-hidden", "true")
    expect(button).toHaveAttribute("aria-expanded", "false")
  },
)

it("toggles the explanation with touch and keyboard activation", async () => {
  const user = userEvent.setup()
  render(
    <Help
      label="Пояснение"
      information={[{ label: "G", description: "для всех возрастов" }]}
    />,
  )
  const button = screen.getByRole("button", { name: "Пояснение" })

  fireEvent.pointerUp(button, { pointerType: "touch" })
  expect(button).toHaveAttribute("aria-expanded", "true")
  expect(screen.getByText(/для всех возрастов/)).toBeInTheDocument()
  fireEvent.pointerUp(button, { pointerType: "touch" })
  expect(button).toHaveAttribute("aria-expanded", "false")

  await user.tab()
  expect(button).toHaveFocus()
  await user.keyboard("{Enter}")
  expect(button).toHaveAttribute("aria-expanded", "true")
  await user.keyboard(" ")
  expect(button).toHaveAttribute("aria-expanded", "false")
})

it("closes on Escape and keeps focus on the trigger", async () => {
  const user = userEvent.setup()
  render(<Help label="Пояснение" variant="solo" text="Текст подсказки" />)
  const button = screen.getByRole("button")

  await user.tab()
  await user.keyboard("{Enter}")
  expect(button).toHaveAttribute("aria-expanded", "true")
  await user.keyboard("{Escape}")
  expect(button).toHaveAttribute("aria-expanded", "false")
  expect(button).toHaveFocus()
})

it("ignores presses inside the tooltip and closes on an outside press", () => {
  render(<Help label="Пояснение" variant="solo" text="Текст подсказки" />)
  const button = screen.getByRole("button")

  fireEvent.pointerUp(button, { pointerType: "touch" })
  fireEvent.pointerDown(screen.getByRole("tooltip"))
  expect(button).toHaveAttribute("aria-expanded", "true")
  fireEvent.pointerDown(document.body)
  expect(button).toHaveAttribute("aria-expanded", "false")
})

it("portals the tooltip into the nearest open dialog", async () => {
  const user = userEvent.setup()
  render(
    <dialog open>
      <Help label="Пояснение" variant="solo" text="Текст подсказки" />
    </dialog>,
  )

  await user.hover(screen.getByRole("button"))
  expect(screen.getByRole("tooltip").parentElement).toBe(
    screen.getByRole("dialog"),
  )
})

it("closes when a parent container scrolls", () => {
  const { container } = render(
    <Help label="Пояснение" variant="solo" text="Текст подсказки" />,
  )
  const button = screen.getByRole("button")

  fireEvent.pointerUp(button, { pointerType: "touch" })
  expect(button).toHaveAttribute("aria-expanded", "true")
  fireEvent.scroll(container)
  expect(button).toHaveAttribute("aria-expanded", "false")
})

it("stays open when the tooltip itself scrolls", () => {
  render(<Help label="Пояснение" variant="solo" text="Текст подсказки" />)
  const button = screen.getByRole("button")
  fireEvent.pointerUp(button, { pointerType: "touch" })
  fireEvent.scroll(screen.getByRole("tooltip"))
  expect(button).toHaveAttribute("aria-expanded", "true")
})
