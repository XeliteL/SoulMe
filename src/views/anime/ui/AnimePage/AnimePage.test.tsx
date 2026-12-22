import { afterEach, describe, expect, it } from "vitest"

import { getAnimeById } from "@/entities/anime"

import AnimePage from "./AnimePage"

import { cleanup, render, screen, within } from "@testing-library/react"

afterEach(() => cleanup())

describe("AnimePage", () => {
  it.each([
    ["k-on", true, false],
    ["akira", false, true],
    ["chainsaw-man-assassins", false, false],
  ] as const)("показывает доступные данные для %s", (id, series, duration) => {
    const anime = getAnimeById(id)
    if (!anime) throw new Error(id)
    render(<AnimePage anime={anime} />)

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      anime.title,
    )
    expect(screen.getByText(anime.description)).toBeInTheDocument()
    expect(Boolean(screen.queryByText("Серии"))).toBe(series)
    expect(Boolean(screen.queryByText("Длительность"))).toBe(duration)
  })

  it("показывает внешний рейтинг с пятью звёздами и ссылкой на сервис", () => {
    const anime = getAnimeById("k-on")
    if (!anime) throw new Error("k-on")
    render(<AnimePage anime={anime} />)

    const link = screen.getByRole("link", { name: /AniList/ })
    expect(link).toHaveAttribute("href", "https://anilist.co/anime/5680/")
    const rating = within(link).getByRole("img", { name: "Оценка 7,8 из 10" })
    expect(rating).toHaveAttribute("title", "Средняя оценка — 78%")
    expect(rating.querySelectorAll(".rating-view__star")).toHaveLength(5)
    expect(screen.queryByRole("link", { name: /Rotten Tomatoes/ })).toBeNull()
    expect(screen.getByText("SoulMe").closest("a")).toBeNull()
  })
})

it("показывает арки и все фильмы Ванписа", () => {
  const anime = getAnimeById("one-piece")
  if (!anime) throw new Error("one-piece")
  render(<AnimePage anime={anime} />)
  expect(screen.getByText("1–3")).toBeInTheDocument()
  expect(screen.getByText("1156–1180")).toBeInTheDocument()
  const relatedSection = within(
    screen.getByRole("region", { name: /^Связанное/ }),
  )
  expect(relatedSection.getAllByRole("link")).toHaveLength(15)
  expect(relatedSection.getByRole("link", { name: /Красный/ })).toHaveAttribute(
    "href",
    "/anime/one-piece-film-15",
  )
})

it.each([
  ["bleach", "1–20", "343–366", "bleach-season2"],
  ["bleach-season5", "1–6", "7–10", "bleach"],
  ["naruto", "1–19", "216–220", "naruto-shippuden"],
  ["naruto-shippuden", "1–32", "494–500", "naruto"],
])("показывает арки и связанные сезоны для %s", (id, first, last, related) => {
  const anime = getAnimeById(id)
  if (!anime) throw new Error(id)
  render(<AnimePage anime={anime} />)
  expect(screen.getByText(first)).toBeInTheDocument()
  expect(screen.getByText(last)).toBeInTheDocument()
  const relatedSection = screen.getByRole("region", { name: /^Связанное/ })
  expect(
    relatedSection.querySelector(`a[href="/anime/${related}"]`),
  ).toBeInTheDocument()
})

it("показывает персонажей франшизы на странице второго сезона Наруто", () => {
  const anime = getAnimeById("naruto-shippuden")
  if (!anime) throw new Error("naruto-shippuden")
  render(<AnimePage anime={anime} />)

  const characters = within(
    screen.getByRole("region", { name: "Персонажи франшизы" }),
  )
  expect(
    characters.getByRole("img", { name: "Наруто Удзумаки" }),
  ).toHaveAttribute("src", "/images/characters/17.webp")
})
