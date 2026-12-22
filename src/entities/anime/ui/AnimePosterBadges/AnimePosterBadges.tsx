import Badge from "@/shared/ui/Badge"
import RatingView from "@/shared/ui/RatingView"

import type { Anime } from "../../model/types"

import "./AnimePosterBadges.scss"

interface AnimePosterBadgesProps {
  status: Anime["status"]
  rating: Anime["rating"]
  isFavorite?: boolean
}

const AnimePosterBadges = ({
  status,
  rating,
  isFavorite,
}: AnimePosterBadgesProps) => {
  return (
    <div className="anime-poster-badges">
      {status !== "announced" && rating.reviewsCount > 0 && (
        <Badge className="anime-poster-badges__rating" variant="accent">
          <RatingView
            value={rating.value}
            reviewsCount={rating.reviewsCount}
            isSolid
          />
        </Badge>
      )}
      {isFavorite && (
        <Badge
          className="anime-poster-badges__favorite"
          variant="favorite"
          iconName="heart"
          iconLabel="В избранном"
        />
      )}
    </div>
  )
}

export default AnimePosterBadges
