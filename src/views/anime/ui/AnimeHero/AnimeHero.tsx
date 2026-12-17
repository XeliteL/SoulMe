import { type Anime, AnimeBanner, bannerCards } from "@/entities/anime"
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
      <AnimeBanner
        variant="hero"
        title={anime.title}
        imgSrc={banner?.imgSrc ?? anime.imgSrc}
        loading="eager"
        actions={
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
        }
      />
    </header>
  )
}

export default AnimeHero
