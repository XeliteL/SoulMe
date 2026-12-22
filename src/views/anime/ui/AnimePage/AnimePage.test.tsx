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
    expect(Boolean(screen.queryByText("Сезоны и серии"))).toBe(series)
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
