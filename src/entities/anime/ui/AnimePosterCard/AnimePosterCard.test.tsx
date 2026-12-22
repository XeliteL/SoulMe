import { afterEach, beforeEach, expect, it, vi } from "vitest"

import type { Anime } from "../../model/types"
import AnimePosterCard from "./AnimePosterCard"

import { cleanup, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

const film = {
  kind: "anime",
  franchiseId: "test",
  seriesId: "test",
  seasonNumber: 1,
  author: "Автор",
  studio: "Студия",
  id: "sample-film",
  title: "Тестовый фильм",
  originalTitle: "Sample Film",
  description: "Описание фильма",
  ageRating: "pg-13",
  genres: ["comedy", "drama"],
  imgSrc: "/images/anime/akira.webp",
  views: 0,
  rating: { value: 8, reviewsCount: 10 },
  type: "film",
  status: "released",
  released: { dateTime: "2024-05-10", label: "10 мая" },
  duration: 125,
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

it("links the poster title and displays the anime type", () => {
  render(<AnimePosterCard {...film} />)

  const heading = screen.getByRole("heading", { name: "Тестовый фильм" })
  expect(within(heading).getByRole("link")).toHaveAttribute(
    "href",
    "/anime/sample-film",
  )
  expect(screen.getByText("Фильм", { exact: true })).toBeInTheDocument()
})

it("shows preview details and the action on mouse hover", async () => {
  const user = userEvent.setup()
  render(
    <AnimePosterCard
      {...film}
      actions={<button type="button">Добавить в список</button>}
    />,
  )

  expect(screen.queryByText(film.originalTitle)).not.toBeInTheDocument()
  await user.hover(screen.getByRole("link", { name: film.title }))

  expect(await screen.findByText(film.originalTitle)).toBeInTheDocument()
  expect(screen.getByText("Описание фильма")).toBeInTheDocument()
  expect(screen.getByText("2024")).toBeInTheDocument()
  expect(screen.getByText("2ч 5мин")).toBeInTheDocument()
  expect(
    screen.getByText("Добавить в список", { selector: "button" }),
  ).toBeInTheDocument()
})
