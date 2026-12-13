import { describe, expect, it } from "vitest"

import { parseFilterFormData } from "./parseFilterFormData"

describe("parseFilterFormData", () => {
  it("preserves repeated genres alongside single values", () => {
    const data = new FormData()
    data.append("genre", "comedy")
    data.append("yearFrom", "2005")
    data.append("genre", "action")
    data.append("type", "film")

    expect(parseFilterFormData(data)).toMatchObject({
      genre: ["comedy", "action"],
      yearFrom: 2005,
      type: ["film"],
    })
  })

  it("ignores empty and invalid fields without dropping valid choices", () => {
    const data = new FormData()
    data.append("ratingFrom", "")
    data.append("ratingTo", "11")
    data.append("genre", "unknown")
    data.append("genre", "comedy")

    const filter = parseFilterFormData(data)
    expect(filter.ratingFrom).toBeUndefined()
    expect(filter.ratingTo).toBeUndefined()
    expect(filter.genre).toEqual(["comedy"])
  })

  it("orders reversed bounds and gives exclusions priority", () => {
    const data = new FormData()
    data.append("yearFrom", "2020")
    data.append("yearTo", "2000")
    data.append("genre", "action")
    data.append("genre", "comedy")
    data.append("excludeGenre", "action")

    expect(parseFilterFormData(data)).toMatchObject({
      yearFrom: 2000,
      yearTo: 2020,
      genre: ["comedy"],
      excludeGenre: ["action"],
    })
  })
})
