import { afterEach, expect, it, vi } from "vitest"

import Help from "./Help"

import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

it("portals the explanation below the center of its button on first hover", async () => {
  const user = userEvent.setup()
  const { container } = render(
    <Help
      label="Пояснение"
      placement="bottom"
      variant="solo"
      text="Текст подсказки"
    />,
  )
  const button = screen.getByRole("button", { name: "Пояснение" })
  vi.spyOn(button, "getBoundingClientRect").mockReturnValue(
    new DOMRect(40, 20, 20, 18),
  )

  expect(button).toHaveAttribute("aria-expanded", "false")
  expect(screen.queryByText("Текст подсказки")).not.toBeInTheDocument()
  await user.hover(button)

  const panel = screen.getByText("Текст подсказки")
  expect(container).toContainElement(button)
  expect(panel.parentElement).toBe(document.body)
  expect(panel).toHaveStyle({ left: "50px", top: "44px" })
  expect(panel).toHaveAttribute("aria-hidden", "false")
  expect(button).toHaveAttribute("aria-expanded", "true")

  await user.unhover(button)
  expect(panel).toHaveAttribute("aria-hidden", "true")
  expect(button).toHaveAttribute("aria-expanded", "false")
})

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
