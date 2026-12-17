import {
  ageRatings,
  type Anime,
  genreLabels,
  statusLabels,
} from "@/entities/anime"

import AnimeSection from "../AnimeSection"

import "./AnimeInfo.scss"

interface AnimeInfoProps {
  anime: Anime
}

const AnimeInfo = ({ anime }: AnimeInfoProps) => (
  <aside className="anime-info">
    <AnimeSection title="О тайтле">
      <dl className="anime-info__list">
        <dt>Статус</dt>
        <dd>{statusLabels[anime.status]}</dd>
        {anime.released && (
          <>
            <dt>Дата выхода</dt>
            <dd>
              <time dateTime={anime.released.dateTime}>
                {anime.released.label}
              </time>
            </dd>
          </>
        )}
        {"duration" in anime && (
          <>
            <dt>Длительность</dt>
            <dd>{anime.duration} мин</dd>
          </>
        )}
        <dt>Рейтинг SoulMe</dt>
        <dd>{anime.rating.value} / 10</dd>
        <dt>Возрастной рейтинг</dt>
        <dd>{ageRatings[anime.ageRating].label}</dd>
        <dt>Жанры</dt>
        <dd>{anime.genres.map((genre) => genreLabels[genre]).join(", ")}</dd>
      </dl>
    </AnimeSection>
  </aside>
)

export default AnimeInfo
