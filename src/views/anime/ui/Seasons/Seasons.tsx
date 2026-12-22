import { type Anime, animeArcs } from "@/entities/anime"
import { pluralize } from "@/shared/lib/format"

import AnimeSection from "../AnimeSection"

import "./Seasons.scss"

const Seasons = ({ anime }: { anime: Anime }) => {
  if (!("episodes" in anime)) return null
  const arcs = animeArcs[anime.id]

  return (
    <AnimeSection
      title={arcs ? "Арки и серии" : "Серии"}
      subtitle={pluralize(
        anime.episodes,
        { one: "серия", few: "серии", other: "серий" },
        "ru",
      )}
    >
      {arcs && (
        <details className="seasons">
          <summary>Все арки · {arcs.length}</summary>
          <ol className="seasons__list">
            {arcs.map(({ firstEpisode, title, year }, index) => {
              const next = arcs[index + 1]
              const last = next ? next.firstEpisode - 1 : anime.episodes
              return (
                <li className="seasons__row" key={firstEpisode}>
                  <span>
                    {title} <small>({year})</small>
                  </span>
                  <strong>
                    {firstEpisode === last
                      ? firstEpisode
                      : `${firstEpisode}–${last}`}
                  </strong>
                </li>
              )
            })}
          </ol>
        </details>
      )}
    </AnimeSection>
  )
}
export default Seasons
