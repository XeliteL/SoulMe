import type { Anime } from "@/entities/anime"
import { BookmarkMenu } from "@/features/bookmarks"

import AnimeHero from "../AnimeHero"
import AnimeInfo from "../AnimeInfo"
import Characters from "../Characters"
import Description from "../Description"
import Reviews from "../Reviews"
import Seasons from "../Seasons"

import "./AnimePage.scss"

interface AnimePageProps {
  anime: Anime
}

const AnimePage = ({ anime }: AnimePageProps) => (
  <article className="anime-page container">
    <AnimeHero anime={anime} />
    <div className="anime-page__body">
      <div className="anime-page__content">
        {"episodes" in anime && <Seasons episodes={anime.episodes} />}
        <Description text={anime.description} />
        <Characters animeId={anime.id} />
        <Reviews />
      </div>
      <div className="anime-page__info">
        <BookmarkMenu
          className="anime-page__bookmark"
          animeId={anime.id}
          backgroundColor="black-09"
        />
        <AnimeInfo anime={anime} />
      </div>
    </div>
  </article>
)

export default AnimePage
