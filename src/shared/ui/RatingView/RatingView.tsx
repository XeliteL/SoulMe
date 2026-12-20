import type { CSSProperties } from "react"
import classNames from "classnames"

import { formatRating, pluralize } from "@/shared/lib/format"
import Icon from "@/shared/ui/Icon"

import "./RatingView.scss"

type RatingViewProps = {
  className?: string
  value: number
  isSolid?: boolean
  starsCount?: 1 | 5
} & (
  | { type?: "base"; reviewsCount: number }
  | { type: "user"; reviewsCount?: never }
  | { type: "external"; title: string }
)

const RatingView = (props: RatingViewProps) => {
  const { className, value, starsCount = 1 } = props
  const grade = formatRating(value, "ru")
  const isUser = props.type === "user"
  const isSolid = props.isSolid ?? (isUser && starsCount === 1)
  const ariaLabel = isUser ? `Ваша оценка ${grade}` : `Оценка ${grade} из 10`
  const title =
    props.type === "external"
      ? props.title
      : isUser
        ? "Ваша оценка"
        : `Оценка на основе ${pluralize(
            props.reviewsCount,
            {
              one: "отзыва",
              few: "отзывов",
              many: "отзывов",
              other: "отзывов",
            },
            "ru",
          )}`

  return (
    <span
      className={classNames(className, "rating-view")}
      style={
        starsCount === 1
          ? ({ "--ratingViewValue": value } as CSSProperties)
          : undefined
      }
      role="img"
      title={title}
      aria-label={ariaLabel}
    >
      <span className="rating-view__stars">
        {Array.from({ length: starsCount }).map((_, index) => (
          <span
            className="rating-view__star"
            key={index}
            style={
              starsCount === 1
                ? undefined
                : ({
                    "--ratingViewValue": value * starsCount - index * 10,
                  } as CSSProperties)
            }
          >
            {(isSolid ?? (isUser && starsCount === 1)) ? (
              <Icon className="rating-view__star-solid" name="star" hasFill />
            ) : (
              <>
                <Icon
                  className="rating-view__star-unfilled"
                  name="star"
                  hasFill
                />
                <Icon
                  className="rating-view__star-filled"
                  name="star"
                  hasFill
                />
              </>
            )}
          </span>
        ))}
      </span>
      <span>{grade}</span>
    </span>
  )
}

export default RatingView
