import { afterEach, describe, expect, it } from "vitest"

import type { Anime, AnimeStatus } from "../../model/types"
import AnimeCard from "./AnimeCard"

import { cleanup, render, screen } from "@testing-library/react"

const announced = {
  kind: "anime",
  franchiseId: "test",
  seriesId: "test",
  seasonNumber: 1,
  author: "Автор",
  studio: "Студия",
  id: "sample",
  title: "Тестовый тайтл",
  originalTitle: "Sample",
  description: "Описание",
  ageRating: "pg-13",
  genres: ["comedy"],
  imgSrc: "/images/anime/soul-eater.webp",
  views: 0,
  rating: { value: 0, reviewsCount: 0 },
  type: "serial",
  status: "announced",
} satisfies Anime

const released = { dateTime: "2025-02-03", label: "3 февраля" }

afterEach(cleanup)

describe("AnimeCard", () => {
  it("shows duration in hours and minutes for a film", () => {
    render(
      <AnimeCard
        {...announced}
        type="film"
        status="released"
        released={released}
        duration={125}
      />,
    )

    expect(screen.getByText("2ч 5мин")).toBeInTheDocument()
  })

  it("shows the full and compact episode counts for a series", () => {
    render(
      <AnimeCard
        {...announced}
        status="ongoing"
        released={released}
        episodes={22}
      />,
    )

    expect(screen.getByText("22 серии")).toBeInTheDocument()
    expect(screen.getByText("22 сер.")).toBeInTheDocument()
  })

  it("omits badges for an announcement without runtime or views in the default mode", () => {
    const { container } = render(<AnimeCard {...announced} />)

    expect(container.querySelector(".badge")).not.toBeInTheDocument()
  })

  it.each<{ status: AnimeStatus; prefix: string }>([
    { status: "released", prefix: "Вышел" },
    { status: "ongoing", prefix: "Выходит с" },
    { status: "announced", prefix: "Выйдет" },
  ])("uses '$prefix' for a dated $status title", ({ status, prefix }) => {
    render(
      <AnimeCard
        {...announced}
        status={status}
        released={released}
        episodes={22}
        showReleaseDate
      />,
    )

    expect(screen.getByRole("link")).toHaveTextContent(`${prefix} 3 февраля`)
    expect(screen.getByText("3 февраля", { selector: "time" })).toHaveAttribute(
      "datetime",
      "2025-02-03",
    )
  })

  it("shows 'Анонс' without a time element when the release date is missing", () => {
    const { container } = render(<AnimeCard {...announced} showReleaseDate />)

    expect(screen.getByText("Анонс")).toBeInTheDocument()
    expect(container.querySelector("time")).not.toBeInTheDocument()
  })
})
