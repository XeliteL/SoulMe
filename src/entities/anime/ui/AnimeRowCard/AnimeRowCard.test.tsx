import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import type { Anime } from "../../model/types"
import AnimeRowCard from "./AnimeRowCard"

import { cleanup, render, screen } from "@testing-library/react"

const announced = {
  kind: "anime",
  franchiseId: "test",
  seriesId: "test",
  seasonNumber: 1,
  author: "Автор",
  studio: "Студия",
  id: "sample",
  title: "Тестовый сериал",
  originalTitle: "Sample Series",
  description: "Описание сериала",
  ageRating: "pg-13",
  genres: ["comedy", "drama"],
  imgSrc: "/images/anime/soul-eater.webp",
  views: 0,
  rating: { value: 8, reviewsCount: 10 },
  type: "serial",
  status: "announced",
} satisfies Anime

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

describe("AnimeRowCard", () => {
  it("links to the title and shows the ISO release year and comma-separated genres", () => {
    render(
      <AnimeRowCard
        {...announced}
        status="released"
        released={{ dateTime: "2024-05-10", label: "10 мая" }}
        episodes={12}
      />,
    )

    expect(
      screen.getByRole("link", { name: "Тестовый сериал" }),
    ).toHaveAttribute("href", "/anime/sample")
    expect(screen.getByText("Sample Series")).toBeInTheDocument()
    expect(screen.getByText("Описание сериала")).toBeInTheDocument()
    expect(
      screen.getByText("Сериал / 2024 / Комедия, Драма"),
    ).toBeInTheDocument()
  })

  it("uses 'Анонс' in place of the year when there is no release date", () => {
    render(<AnimeRowCard {...announced} />)

    expect(
      screen.getByText("Сериал / Анонс / Комедия, Драма"),
    ).toBeInTheDocument()
  })
})
