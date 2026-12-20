import RatingView from "@/shared/ui/RatingView"

import type { RatingItem } from "./getAnimeRatings"

import "./AnimeRating.scss"

const AnimeRating = ({ rating }: { rating: RatingItem }) => {
  const className = `anime-rating anime-rating--${rating.type}`
  const content = (
    <>
      <span className="anime-rating__caption">{rating.service}</span>
      <RatingView {...rating} starsCount={5} />
    </>
  )

  return rating.type === "external" ? (
    <a className={className} href={rating.href} title={rating.title}>
      {content}
    </a>
  ) : (
    <div className={className}>{content}</div>
  )
}

export default AnimeRating
