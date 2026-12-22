import { existsSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"

import { animeItems } from "./animeItems"

describe("animeItems", () => {
  it("ссылается только на существующие постеры", () => {
    for (const { imgSrc } of animeItems) {
      expect(existsSync(join(process.cwd(), "public", imgSrc)), imgSrc).toBe(
        true,
      )
    }
  })
})

it("сохраняет уникальные адреса и связь с первой частью", () => {
  const ids = new Set(animeItems.map((item) => item.id))
  expect(ids.size).toBe(animeItems.length)
  for (const item of animeItems) {
    expect(ids.has(item.franchiseId), item.id).toBe(true)
    expect(item.seasonNumber).toBeGreaterThan(0)
  }
})

it("связывает сезоны с первым выпуском сериала внутри франшизы", () => {
  const byId = new Map(animeItems.map((item) => [item.id, item]))
  for (const item of animeItems) {
    const first = byId.get(item.seriesId)
    expect(first?.franchiseId, item.id).toBe(item.franchiseId)
    expect(first?.seriesId, item.id).toBe(item.seriesId)
    if (item.type === "serial") {
      expect(first?.seasonNumber, item.id).toBe(1)
      expect(first?.type, item.id).toBe("serial")
    }
  }
  expect(byId.get("k-on-season2")?.seriesId).toBe("k-on")
  expect(byId.get("one-piece-film-1")?.seriesId).toBe("one-piece-film-1")
})
