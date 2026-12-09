import { afterEach, expect, it, vi } from "vitest"

import RandomAnimeButton from "./RandomAnimeButton"

import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

const { push } = vi.hoisted(() => ({ push: vi.fn() }))
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }))

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  push.mockClear()
})

it("navigates to a randomly selected result", async () => {
  vi.spyOn(Math, "random").mockReturnValue(0.75)
  render(<RandomAnimeButton animeIds={["first", "second"]} />)

  await userEvent
    .setup()
    .click(screen.getByRole("button", { name: "Случайное аниме" }))
  expect(push).toHaveBeenCalledExactlyOnceWith("/anime/second")
})

it("is disabled when there are no results", () => {
  render(<RandomAnimeButton animeIds={[]} />)
  const button = screen.getByRole("button", { name: "Случайное аниме" })

  expect(button).toBeDisabled()
  fireEvent.click(button)
  expect(push).not.toHaveBeenCalled()
})
