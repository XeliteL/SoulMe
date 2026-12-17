import {
  AnimeBanner,
  bannerCards,
  getAnimeById,
  getAnimeHref,
  getAnimePlayerHref,
} from "@/entities/anime"
import { BookmarkMenu, BookmarkToggle } from "@/features/bookmarks"
import Button from "@/shared/ui/Button"
import Section from "@/shared/ui/Section"
import Slider from "@/shared/ui/Slider"

import "./CatalogBanner.scss"

const slides = bannerCards.flatMap(({ animeId, ...card }) => {
  const anime = getAnimeById(animeId)

  return anime ? [{ ...card, anime }] : []
})

const CatalogBanner = () => {
  const titleId = "catalog-banner-title"

  return (
    <Section className="catalog-banner" ariaLabelledby={titleId}>
      <h1 className="visually-hidden" id={titleId}>
        Аниме
      </h1>
      <Slider
        variant="banner"
        navigationPosition="abs-bottom"
        hasScrollbarOnMobile={false}
        isBeyondTheViewportOnMobileS={false}
      >
        {slides.map(({ anime, description, imgSrc }, index) => (
          <AnimeBanner
            variant="catalog"
            title={anime.title}
            description={description}
            imgSrc={imgSrc}
            actions={
              <div className="catalog-banner__footer">
                <Button
                  className="catalog-banner__play-button"
                  href={getAnimePlayerHref(anime.id)}
                  iconName="play"
                  label="Смотреть"
                  hasFillIcon
                />
                <div className="catalog-banner__actions">
                  <BookmarkToggle animeId={anime.id} view="bookmarks" />
                  <BookmarkMenu animeId={anime.id} variant="compact" />
                  <Button
                    variant="black-06"
                    iconName="information"
                    label="Информация"
                    href={getAnimeHref(anime.id)}
                    isLabelHidden
                  />
                </div>
              </div>
            }
            loading={index === 0 ? "eager" : undefined}
            key={anime.id}
          />
        ))}
      </Slider>
    </Section>
  )
}

export default CatalogBanner
