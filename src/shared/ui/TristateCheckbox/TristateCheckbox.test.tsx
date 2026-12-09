import { useState } from "react"
import { afterEach, expect, it } from "vitest"

import TristateCheckbox, { type TriState } from "./TristateCheckbox"

import { cleanup, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

afterEach(cleanup)

const ControlledOption = () => {
  const [state, setState] = useState<TriState>("none")

  return (
    <TristateCheckbox label="Комедия" state={state} onStateChange={setState} />
  )
}

it("cycles through all three states and announces the selection", async () => {
  const user = userEvent.setup()
  render(<ControlledOption />)
  const option = screen.getByRole("button", { name: /Комедия/ })

  expect(option).toHaveAccessibleName(/Комедия, не включено/)
  await user.click(option)
  expect(option).toHaveAccessibleName(/Комедия, включено/)
  expect(option.querySelector("use")).toHaveAttribute(
    "href",
    expect.stringMatching(/#plus$/),
  )
  await user.keyboard(" ")
  expect(option).toHaveAccessibleName(/Комедия, исключено/)
  expect(option.querySelector("use")).toHaveAttribute(
    "href",
    expect.stringMatching(/#minus$/),
  )
  await user.click(option)
  expect(option).toHaveAccessibleName(/Комедия, не включено/)
  expect(option.querySelector("svg")).toBeNull()
})
