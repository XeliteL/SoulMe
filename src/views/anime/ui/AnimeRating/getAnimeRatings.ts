import { type Anime, getExternalRatings } from "@/entities/anime"

export type RatingItem = { service: string; value: number } & (
  | { type: "user" }
  | { type: "base"; reviewsCount: number }
  | { type: "external"; href: string; title: string }
)

export const getAnimeRatings = (anime: Anime, userRating: number) => {
  const ratings: RatingItem[] = [
    { type: "user", service: "Ваша оценка", value: userRating },
  ]

  if (anime.rating.reviewsCount > 0)
    ratings.push({ type: "base", service: "SoulMe", ...anime.rating })
  const external = getExternalRatings(anime.id)
  if (!external) return ratings

  const { imdb, aniList, rottenTomatoes } = external
  if (external.shikimori)
    ratings.push({
      type: "external",
      service: "Shikimori",
      href: `https://shikimori.one/animes/${external.shikimori.id}`,
      value: external.shikimori.value,
      title: "Средняя оценка на Shikimori",
    })
  if (imdb) {
    ratings.push({
      type: "external",
      service: "IMDb",
      href: `https://www.imdb.com/title/${imdb.id}/`,
      value: imdb.value,
      title: `Голосов — ${imdb.votes.toLocaleString("ru-RU")}`,
    })
  }

  if (aniList)
    ratings.push({
      type: "external",
      service: "AniList",
      href: `https://anilist.co/anime/${aniList.id}/`,
      value: aniList.meanScore / 10,
      title: `Средняя оценка — ${aniList.meanScore}%`,
    })

  if (rottenTomatoes) {
    const { path, critics, audience } = rottenTomatoes
    for (const [label, value] of [
      ["критики", critics],
      ["зрители", audience],
    ] as const) {
      if (value == null) continue
      ratings.push({
        type: "external",
        service: `Rotten Tomatoes · ${label}`,
        href: `https://www.rottentomatoes.com/${path}`,
        value: value / 10,
        title: `Доля положительных отзывов — ${value}%`,
      })
    }
  }

  return ratings
}
