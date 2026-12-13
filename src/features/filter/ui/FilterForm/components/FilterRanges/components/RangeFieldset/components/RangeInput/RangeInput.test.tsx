import { afterEach, expect, it, vi } from "vitest"

import RangeInput from "./RangeInput"

import { cleanup, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

afterEach(cleanup)

it("steps by 0.1 while preserving hundredths and respecting the upper bound", async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn((event) => event.preventDefault())
  render(
    <form onSubmit={onSubmit}>
      <RangeInput
        name="ratingFrom"
        ariaLabel="Рейтинг от"
        defaultValue={7.25}
        min={0}
        max={10}
        step={0.01}
        stepCount={10}
      />
    </form>,
  )

  const input = screen.getByRole("spinbutton", { name: "Рейтинг от" })
  const up = screen.getByRole("button", {
    name: "Увеличить значение поля Рейтинг от",
  })
  const down = screen.getByRole("button", {
    name: "Уменьшить значение поля Рейтинг от",
  })
  expect(input).toHaveValue(7.25)
  await user.click(up)
  expect(input).toHaveValue(7.35)
  await user.click(down)
  expect(input).toHaveValue(7.25)
  await user.clear(input)
  await user.type(input, "9.95")
  await user.click(up)
  expect(input).toHaveValue(10)
  expect(onSubmit).not.toHaveBeenCalled()
})
