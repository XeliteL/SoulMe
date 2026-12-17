import Image from "next/image"

import { type Anime, bannerCards } from "@/entities/anime"
import { BookmarkMenu, BookmarkToggle } from "@/features/bookmarks"
import Button from "@/shared/ui/Button"

import "./AnimeHero.scss"

interface AnimeHeroProps {
  anime: Anime
}

const AnimeHero = ({ anime }: AnimeHeroProps) => {
  const banner = bannerCards.find(({ animeId }) => animeId === anime.id)

  return (
    <header className="anime-hero" id="player">
      <Image
        className="anime-hero__image"
        src={banner?.imgSrc ?? anime.imgSrc}
        alt=""
        sizes="100vw"
        fill
        loading="eager"
        fetchPriority="high"
      />
      <div className="anime-hero__body">
        <h1 className="h2">{anime.title}</h1>
        <div className="anime-hero__actions">
          <Button
            label={anime.status === "announced" ? "Анонс" : "Смотреть"}
            iconName="play"
            hasFillIcon
            disabled
          />
          <BookmarkToggle animeId={anime.id} view="bookmarks" />
          <BookmarkMenu animeId={anime.id} variant="compact" />
        </div>
      </div>
    </header>
  )
}

export default AnimeHero
