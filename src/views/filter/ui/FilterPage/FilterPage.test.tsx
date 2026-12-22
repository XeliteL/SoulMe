import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import type { Anime } from "@/entities/anime"

import FilterPage from "./FilterPage"

import { cleanup, render, screen, within } from "@testing-library/react"

vi.mock("@/entities/anime/api/animeItems", () => {
  const base = {
    kind: "anime",
    franchiseId: "test",
    seriesId: "test",
    seasonNumber: 1,
    author: "Автор",
    studio: "Студия",
    ageRating: "pg-13",
    imgSrc: "/images/anime/akira.webp",
    views: 100,
    rating: { value: 8, reviewsCount: 10 },
    status: "released",
    released: { dateTime: "2024-05-10", label: "10 мая" },
  } as const
  const film = {
    ...base,
    id: "comedy-film",
    title: "Комедийный фильм",
    originalTitle: "Comedy Film",
    description: "Описание фильма",
    genres: ["comedy"],
    type: "film",
    duration: 100,
  } satisfies Anime

  return {
    animeItems: [
      film,
      {
        ...base,
        id: "drama-series",
        title: "Драматический сериал",
        originalTitle: "Drama Series",
        description: "Описание сериала",
        genres: ["drama"],
        type: "serial",
        episodes: 12,
      },
    ] satisfies Anime[],
  }
})

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
}))

beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  )
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const renderPage = async (searchParams: Record<string, string | string[]>) =>
  render(
    await FilterPage({
      params: Promise.resolve({}),
      searchParams: Promise.resolve(searchParams),
    }),
  )

const getViewLinks = () =>
  within(screen.getByRole("navigation", { name: "Вид каталога" }))

describe("FilterPage", () => {
  it("renders the filtered number of poster cards in the default view", async () => {
    await renderPage({ collection: "comedy", genre: "comedy" })

    expect(
      screen.getByRole("heading", { level: 1, name: "Комедия" }),
    ).toBeInTheDocument()

    expect(screen.getAllByRole("article")).toHaveLength(1)
    expect(screen.getByRole("article")).toHaveClass("anime-poster-card")
    expect(
      screen.getByRole("link", { name: "Комедийный фильм" }),
    ).toHaveAttribute("href", "/anime/comedy-film")
    expect(
      getViewLinks().getByRole("link", { name: /сеткой/ }),
    ).toHaveAttribute("aria-current", "true")
  })

  it("shows the default catalog heading and explains an empty search", async () => {
    await renderPage({ search: "несуществующий тайтл" })

    expect(
      screen.getByRole("heading", { level: 1, name: "Каталог" }),
    ).toBeInTheDocument()
    expect(
      screen.getByText("По запросу «несуществующий тайтл» ничего не нашлось"),
    ).toBeInTheDocument()
    expect(screen.queryByRole("article")).not.toBeInTheDocument()
  })

  it("renders row cards in list view and preserves filters in both view links", async () => {
    await renderPage({
      collection: "trends",
      genre: ["comedy", "drama"],
      excludeGenre: "horror",
      type: "serial",
      sort: "title",
      order: "desc",
      search: "драматический",
      view: "list",
    })

    expect(screen.getAllByRole("article")).toHaveLength(1)
    expect(
      screen.getByRole("heading", { level: 1, name: "Популярное" }),
    ).toBeInTheDocument()
    expect(screen.getByRole("article")).toHaveClass("anime-row-card")
    expect(screen.getByText("Сериал / 2024 / Драма")).toBeInTheDocument()

    const views = getViewLinks()
    const grid = views.getByRole("link", { name: /сеткой/ })
    const list = views.getByRole("link", { name: /списком/ })
    expect(list).toHaveAttribute("aria-current", "true")
    expect(grid).not.toHaveAttribute("aria-current")

    const gridUrl = new URL((grid as HTMLAnchorElement).href)
    const listUrl = new URL((list as HTMLAnchorElement).href)
    expect(gridUrl.pathname).toBe("/catalog/filter")
    expect(listUrl.pathname).toBe("/catalog/filter")
    expect(gridUrl.searchParams.getAll("genre")).toEqual(["comedy", "drama"])
    expect(Object.fromEntries(gridUrl.searchParams)).toEqual({
      collection: "trends",
      genre: "drama",
      excludeGenre: "horror",
      type: "serial",
      sort: "title",
      order: "desc",
      search: "драматический",
    })
    expect(listUrl.searchParams.get("view")).toBe("list")
    listUrl.searchParams.delete("view")
    expect(listUrl.search).toBe(gridUrl.search)
  })
})
