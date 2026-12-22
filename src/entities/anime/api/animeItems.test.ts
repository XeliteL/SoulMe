import { createHash } from "node:crypto"
import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"

import { getHeroBannerSrc } from "../config/bannerCards"
import { animeArcs } from "./animeArcs"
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

it("делит каждый сериал с арками на последовательные диапазоны с первой серии", () => {
  for (const [id, arcs] of Object.entries(animeArcs)) {
    const anime = animeItems.find((item) => item.id === id)
    if (!anime || !("episodes" in anime) || !arcs) throw new Error(id)
    expect(arcs[0]?.firstEpisode, id).toBe(1)
    for (const [index, arc] of arcs.entries()) {
      expect(arc.firstEpisode, id).toBeGreaterThan(
        arcs[index - 1]?.firstEpisode ?? 0,
      )
      expect(arc.firstEpisode, id).toBeLessThanOrEqual(anime.episodes)
    }
  }
})

it("у каждого выпуска свой хиро-баннер", () => {
  const seen = new Map<string, string>()
  for (const { id } of animeItems) {
    const path = join(process.cwd(), "public", getHeroBannerSrc(id))
    const hash = createHash("sha256").update(readFileSync(path)).digest("hex")
    expect(seen.get(hash), id).toBeUndefined()
    seen.set(hash, id)
  }
})
