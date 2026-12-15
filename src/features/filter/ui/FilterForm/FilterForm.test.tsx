import { afterEach, describe, expect, it, vi } from "vitest"

import { parseFilter } from "../../model/filterSchema"
import FilterForm from "./FilterForm"

import { cleanup, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

const push = vi.hoisted(() => vi.fn())
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }))

afterEach(() => {
  cleanup()
  push.mockClear()
})

describe("FilterForm", () => {
  it("preserves repeated genres and omits defaults and empty fields in the URL", async () => {
    const user = userEvent.setup()
    render(
      <FilterForm
        animeIds={[]}
        filter={{
          genre: ["comedy", "action"],
          sort: "views",
          order: "desc",
          view: "grid",
        }}
      />,
    )

    await user.click(screen.getByRole("button", { name: "Применить" }))

    expect(push).toHaveBeenCalledTimes(1)
    const [href, options] = push.mock.calls[0]
    const url = new URL(href, "https://example.org")
    expect(url.pathname).toBe("/catalog/filter")
    expect([...url.searchParams].sort()).toEqual([
      ["genre", "action"],
      ["genre", "comedy"],
    ])
    expect(options).toEqual({ scroll: false })
  })

  it("clears only the current search on panel reset and both on form reset", async () => {
    const user = userEvent.setup()
    const { container } = render(<FilterForm animeIds={[]} filter={{}} />)
    const main = within(
      container.querySelector<HTMLElement>(".filter-form__main")!,
    )
    const open = async (label: string) => {
      await user.click(
        main.getByRole("button", { name: new RegExp("^" + label) }),
      )
      return within(screen.getByRole("region", { name: label }))
    }

    const genres = await open("Жанры")
    await user.type(genres.getByRole("searchbox"), "ком")
    await user.click(genres.getByRole("button", { name: "Выбрать" }))
    const tags = await open("Теги")
    const search = tags.getByRole("searchbox")
    await user.type(search, "тег")
    await user.click(tags.getByRole("button", { name: "Сбросить" }))
    expect(search).toHaveValue("")
    expect(genres.getByRole("searchbox")).toHaveValue("ком")

    await user.type(search, "тег")
    await user.click(tags.getByRole("button", { name: "Выбрать" }))
    await user.click(main.getByRole("button", { name: "Сбросить" }))
    for (const label of ["Жанры", "Теги"]) {
      const panel = within(screen.getByRole("region", { name: label }))
      expect(panel.getByRole("searchbox")).toHaveValue("")
    }
    expect(push).not.toHaveBeenCalled()
  })

  it("clears unapplied fields and genre selections without navigation", async () => {
    const user = userEvent.setup()
    const { container } = render(<FilterForm animeIds={[]} filter={{}} />)
    const main = within(
      container.querySelector<HTMLElement>(".filter-form__main")!,
    )
    const year = main.getByRole("spinbutton", { name: "Год от" })
    await user.type(year, "2020")
    await user.click(main.getByRole("button", { name: /^Жанры/ }))
    const genres = within(screen.getByRole("region", { name: "Жанры" }))
    await user.click(
      genres.getByRole("button", { name: /Комедия, не включено/ }),
    )
    await user.click(genres.getByRole("button", { name: "Выбрать" }))
    await user.click(main.getByRole("button", { name: "Сбросить" }))

    expect(year).toHaveValue(null)
    expect(
      main.getByRole("button", { name: "Жанры · Любые" }),
    ).toBeInTheDocument()
  })

  it("restores filters and preserves the draft while moving between panels", async () => {
    const user = userEvent.setup()
    render(
      <FilterForm
        animeIds={[]}
        filter={parseFilter({
          yearFrom: "2000",
          type: "film",
          genre: "comedy",
          excludeGenre: "horror",
          tag: "must-watch",
          tagMatch: "all",
        })}
      />,
    )

    const year = screen.getByRole("spinbutton", { name: "Год от" })
    const main = within(year.closest(".filter-form__main")!)
    expect(year).toHaveValue(2000)
    expect(screen.getByRole("checkbox", { name: "Фильм" })).toBeChecked()
    await user.clear(year)
    await user.type(year, "2020")

    await user.click(
      main.getByRole("button", { name: "Жанры · выбрано: 1, исключено: 1" }),
    )
    const genreRegion = screen.getByRole("region", { name: "Жанры" })
    expect(genreRegion.closest("[inert]")).toBeNull()
    const genres = within(genreRegion)
    expect(
      genres.getByRole("button", { name: /Комедия, включено/ }),
    ).toBeInTheDocument()
    expect(
      genres.getByRole("button", { name: /Хоррор, исключено/ }),
    ).toBeInTheDocument()
    await user.click(genres.getByRole("button", { name: "Выбрать" }))
    expect(genreRegion.closest("[inert]")).not.toBeNull()
    expect(year).toHaveValue(2020)

    await user.click(main.getByRole("button", { name: /^Теги/ }))
    const tags = within(screen.getByRole("region", { name: "Теги" }))
    expect(
      tags.getByRole("button", { name: /Обязательно посмотрите, включено/ }),
    ).toBeInTheDocument()
    expect(
      tags.getByRole("button", { name: "Строгое совпадение", pressed: true }),
    ).toBeInTheDocument()
    await user.click(tags.getByRole("button", { name: "Сбросить" }))
    expect(
      tags.getByRole("button", { name: /Обязательно посмотрите, не включено/ }),
    ).toBeInTheDocument()
    await user.click(tags.getByRole("button", { name: "Теги" }))

    expect(year).toHaveValue(2020)
    await user.click(main.getByRole("button", { name: /^Жанры/ }))
    expect(
      genres.getByRole("button", { name: /Комедия, включено/ }),
    ).toBeInTheDocument()
  })

  it("submits selections hidden by search alongside the current catalog settings", async () => {
    const user = userEvent.setup()
    const { container } = render(
      <FilterForm
        animeIds={[]}
        filter={parseFilter({
          genre: ["comedy", "action"],
          tag: "must-watch",
          yearFrom: "2000",
          search: "тест",
          sort: "title",
          order: "desc",
          view: "list",
        })}
      />,
    )
    const form = container.querySelector("form")!
    const main = within(form.querySelector(".filter-form__main")!)
    const submissions: FormData[] = []
    form.addEventListener("submit", (event) => {
      event.preventDefault()
      submissions.push(new FormData(form))
    })

    expect(screen.getByRole("link", { name: "Сбросить" })).toHaveAttribute(
      "href",
      "/catalog/filter?sort=title&order=desc&view=list",
    )

    await user.click(main.getByRole("button", { name: /^Жанры/ }))
    const genreRegion = screen.getByRole("region", { name: "Жанры" })
    expect(genreRegion.closest("[inert]")).toBeNull()
    const genres = within(genreRegion)
    await user.click(genres.getByRole("button", { name: /Экшен, включено/ }))
    await user.click(
      genres.getByRole("button", {
        name: "Строгое совпадение",
        pressed: false,
      }),
    )
    await user.type(genres.getByRole("searchbox"), "драма")
    expect(
      genres.queryByRole("button", { name: /Комедия/ }),
    ).not.toBeInTheDocument()
    await user.click(genres.getByRole("button", { name: "Выбрать" }))
    expect(genreRegion.closest("[inert]")).not.toBeNull()

    await user.click(main.getByRole("button", { name: /^Теги/ }))
    const tags = within(screen.getByRole("region", { name: "Теги" }))
    expect(
      tags.getByRole("button", { name: "Строгое совпадение", pressed: false }),
    ).toBeInTheDocument()
    await user.click(
      tags.getByRole("button", { name: /Обязательно посмотрите, включено/ }),
    )
    await user.click(tags.getByRole("button", { name: "Выбрать" }))

    expect(submissions).toHaveLength(0)
    await user.click(screen.getByRole("button", { name: "Применить" }))
    expect(submissions).toHaveLength(1)
    const submitted = Object.fromEntries(submissions[0])
    expect(submitted).toMatchObject({
      genre: "comedy",
      excludeGenre: "action",
      excludeTag: "must-watch",
      match: "all",
      yearFrom: "2000",
      search: "тест",
      sort: "title",
      order: "desc",
      view: "list",
    })
    expect(submitted).not.toHaveProperty("tag")
    expect(submitted).not.toHaveProperty("tagMatch")
  })
})
