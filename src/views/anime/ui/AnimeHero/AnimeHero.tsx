import { type Anime, AnimeBanner, heroBanners } from "@/entities/anime"
import Button from "@/shared/ui/Button"

import "./AnimeHero.scss"

interface AnimeHeroProps {
  anime: Anime
}

const AnimeHero = ({ anime }: AnimeHeroProps) => {
  const banner = heroBanners.find(({ animeId }) => animeId === anime.id)

  return (
    <header className="anime-hero" id="player">
      <AnimeBanner
        variant="hero"
        title={anime.title}
        imgSrc={banner?.imgSrc ?? anime.imgSrc}
        loading="eager"
        actions={
          <Button
            className="anime-hero__actions"
            label={anime.status === "announced" ? "Анонс" : "Смотреть"}
            iconName="play"
            hasFillIcon
            disabled
          />
        }
      />
    </header>
  )
}

export default AnimeHero
