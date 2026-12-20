import { afterEach, describe, expect, it } from "vitest"

import RatingView from "./RatingView"

import { cleanup, render, screen } from "@testing-library/react"

afterEach(() => {
  cleanup()
})

describe("RatingView", () => {
  it("shows the grade out of ten with the reviews count", () => {
    render(<RatingView value={8.3} reviewsCount={21} />)

    const rating = screen.getByRole("img", { name: "Оценка 8,3 из 10" })

    expect(rating.querySelectorAll(".rating-view__star")).toHaveLength(1)
    expect(rating).toHaveTextContent("8,3")
    expect(rating).toHaveAttribute("title", "Оценка на основе 21 отзыва")
    expect(rating.style.getPropertyValue("--ratingViewValue")).toBe("8.3")
  })

  it("shows the user grade without reviews", () => {
    render(<RatingView type="user" value={8} />)

    const rating = screen.getByRole("img", { name: "Ваша оценка 8,0" })

    expect(rating).toHaveAttribute("title", "Ваша оценка")
    expect(rating.querySelector(".rating-view__star-solid")).toBeInTheDocument()
  })

  it.each([
    [0, [0, 0, 0, 0, 0]],
    [5, [100, 100, 50, 0, 0]],
    [8.3, [100, 100, 100, 100, 15]],
    [10, [100, 100, 100, 100, 100]],
  ] as const)(
    "distributes a user grade of %s across five stars",
    (value, expected) => {
      render(<RatingView type="user" value={value} starsCount={5} />)

      const stars = screen
        .getByRole("img")
        .querySelectorAll<HTMLElement>(".rating-view__star")
      expect(stars).toHaveLength(5)
      const percentages = Array.from(stars, (star) => {
        expect(
          star.querySelector(".rating-view__star-filled"),
        ).toBeInTheDocument()
        expect(
          star.querySelector(".rating-view__star-unfilled"),
        ).toBeInTheDocument()
        const raw = parseFloat(star.style.getPropertyValue("--ratingViewValue"))
        // Mirror the SCSS clamp because jsdom does not render clip-path.
        return Math.min(100, Math.max(0, raw * 10))
      })
      expect(percentages).toEqual(expected)
    },
  )

  it("allows overriding the solid user star", () => {
    render(<RatingView type="user" value={7} isSolid={false} />)
    const rating = screen.getByRole("img")
    expect(
      rating.querySelector(".rating-view__star-filled"),
    ).toBeInTheDocument()
    expect(rating.querySelector(".rating-view__star-solid")).toBeNull()
  })
})
