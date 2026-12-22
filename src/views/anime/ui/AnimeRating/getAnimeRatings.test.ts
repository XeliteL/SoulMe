import { expect, it } from "vitest"

import { animeItems, getAnimeById } from "@/entities/anime"

import { getAnimeRatings } from "./getAnimeRatings"

it("объединяет личную оценку, SoulMe и оценки сервисов", () => {
  const anime = getAnimeById("death-note")
  if (!anime) throw new Error("death-note")

  const ratings = getAnimeRatings(anime, 7)
  expect(ratings[0]).toMatchObject({ type: "user", value: 7 })
  expect(ratings[1]).toMatchObject(anime.rating)
  expect(ratings.slice(2).map(({ value }) => value)).toEqual([
    8.9, 8.4, 10, 9.6,
  ])
  expect(ratings.map(({ service }) => service)).toEqual([
    "Ваша оценка",
    "SoulMe",
    "IMDb",
    "AniList",
    "Rotten Tomatoes · критики",
    "Rotten Tomatoes · зрители",
  ])
  expect(getAnimeRatings({ ...anime, id: "missing" }, 7)).toEqual(
    ratings.slice(0, 2),
  )
})

it("показывает оценку SoulMe у вышедших выпусков и скрывает её у анонсов", () => {
  for (const anime of animeItems) {
    const base = getAnimeRatings(anime, 0).find((item) => item.type === "base")
    if (anime.status === "announced") {
      expect(base, anime.id).toBeUndefined()
      continue
    }
    expect(base, anime.id).toMatchObject({ service: "SoulMe", ...anime.rating })
    expect(anime.rating.value, anime.id).toBeGreaterThan(0)
    expect(anime.rating.value, anime.id).toBeLessThanOrEqual(10)
    expect(anime.rating.reviewsCount, anime.id).toBeGreaterThan(0)
  }
})
