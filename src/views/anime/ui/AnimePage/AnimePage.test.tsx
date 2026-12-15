import { afterEach, describe, expect, it } from "vitest"

import { getAnimeById } from "@/entities/anime"

import AnimePage from "./AnimePage"

import { cleanup, render, screen } from "@testing-library/react"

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
})
