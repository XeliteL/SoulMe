import { afterEach, expect, it, vi } from "vitest"

import PanelButton from "./PanelButton"

import { cleanup, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

afterEach(cleanup)

it("uses the appropriate chevron and navigates without submitting the form", async () => {
  const user = userEvent.setup()
  const onNavigate = vi.fn()
  const onSubmit = vi.fn((event) => event.preventDefault())
  const { rerender } = render(
    <form onSubmit={onSubmit}>
      <PanelButton label="Жанры" onClick={onNavigate} />
    </form>,
  )
  const button = screen.getByRole("button", { name: "Жанры" })
  expect(button.querySelector("use")).toHaveAttribute(
    "href",
    expect.stringMatching(/#chevron-right$/),
  )
  await user.click(button)

  rerender(
    <form onSubmit={onSubmit}>
      <PanelButton label="Жанры" direction="back" onClick={onNavigate} />
    </form>,
  )
  expect(button.querySelector("use")).toHaveAttribute(
    "href",
    expect.stringMatching(/#chevron-left$/),
  )
  await user.click(button)

  expect(onNavigate).toHaveBeenCalledTimes(2)
  expect(onSubmit).not.toHaveBeenCalled()
})
