import { afterEach, expect, it, vi } from "vitest"

import FilterOptionsPanel from "./FilterOptionsPanel"

import { cleanup, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

afterEach(cleanup)

it("filters labels, clears the query and exposes the original selection again", async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn((event) => event.preventDefault())
  const setState = vi.fn()
  render(
    <form onSubmit={onSubmit}>
      <FilterOptionsPanel
        label="Жанры"
        placeholder="жанрам"
        options={[
          { id: "drama", label: "Драма", state: "include", setState },
          { id: "school", label: "Школа", state: "none", setState },
        ]}
        isStrict={false}
        onBack={vi.fn()}
        onReset={vi.fn()}
        onStrictChange={vi.fn()}
      />
      <button type="submit">Применить</button>
    </form>,
  )

  const search = screen.getByRole("searchbox", { name: "Поиск по жанрам" })
  await user.type(search, "  ШКОЛА{Enter}")
  expect(onSubmit).not.toHaveBeenCalled()
  expect(
    screen.queryByRole("button", { name: /Драма/ }),
  ).not.toBeInTheDocument()
  await user.click(screen.getByRole("button", { name: /Школа, не включено/ }))
  expect(setState).toHaveBeenCalledExactlyOnceWith("include")

  await user.click(screen.getByRole("button", { name: "Очистить поиск" }))
  expect(search).toHaveValue("")
  expect(
    screen.getByRole("button", { name: /Драма, включено/ }),
  ).toBeInTheDocument()
})
