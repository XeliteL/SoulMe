import { afterEach, describe, expect, it } from "vitest"

import AnimeBanner from "./AnimeBanner"

import { cleanup, render, screen } from "@testing-library/react"

afterEach(cleanup)

describe("AnimeBanner", () => {
  it.each([
    ["catalog", 2, "Описание"],
    ["hero", 1, undefined],
  ] as const)("рендерит баннер %s", (variant, level, description) => {
    render(
      <AnimeBanner
        variant={variant}
        title="Рок-тихоня!"
        imgSrc="/banner.jpg"
        description={description}
        actions={<button>Смотреть</button>}
      />,
    )

    expect(
      screen.getByRole("heading", { level, name: "Рок-тихоня!" }),
    ).toBeInTheDocument()
    expect(screen.queryByText("Описание")?.textContent).toBe(description)
    expect(screen.getByRole("button", { name: "Смотреть" })).toBeInTheDocument()
  })
})
