import { expect, it } from "vitest"

import { getAnimeById } from "@/entities/anime"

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
