import { type Anime, genreLabels, statusLabels } from "@/entities/anime"
import ExpandableChips from "@/shared/ui/ExpandableChips"

import AnimeRating, { getAnimeRatings } from "../AnimeRating"
import AnimeSection from "../AnimeSection"

import "./AnimeInfo.scss"

interface AnimeInfoProps {
  anime: Anime
}

const AnimeInfo = ({ anime }: AnimeInfoProps) => {
  const ratings = getAnimeRatings(anime, 10)

  return (
    <aside className="anime-info">
      <AnimeSection title="О тайтле" isTitleHidden>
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
          <dt>Рейтинг</dt>
          <dd className="anime-info__ratings">
            <ul className="anime-info__ratings--list">
              {ratings.map((rating) => (
                <li key={rating.service}>
                  <AnimeRating rating={rating} />
                </li>
              ))}
            </ul>
          </dd>
          <dt>Жанры</dt>
          <dd>
            <ExpandableChips
              items={anime.genres.map((genre) => ({
                id: genre,
                label: genreLabels[genre],
              }))}
              chipSize="large"
            />
          </dd>
        </dl>
      </AnimeSection>
    </aside>
  )
}

export default AnimeInfo
