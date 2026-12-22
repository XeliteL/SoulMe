import { type Anime, AnimeBanner, getHeroBannerSrc } from "@/entities/anime"
import Button from "@/shared/ui/Button"

import "./AnimeHero.scss"

interface AnimeHeroProps {
  anime: Anime
}

const AnimeHero = ({ anime }: AnimeHeroProps) => {
  return (
    <header className="anime-hero" id="player">
      <AnimeBanner
        variant="hero"
        title={anime.title}
        imgSrc={getHeroBannerSrc(anime.id)}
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
