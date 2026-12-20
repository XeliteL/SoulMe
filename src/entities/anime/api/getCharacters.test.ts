import { existsSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"

import { animeItems } from "./animeItems"
import { getCharacters } from "./getCharacters"

describe("getCharacters", () => {
  it.each(animeItems)(
    "возвращает 5–10 разных персонажей с портретами для $id",
    ({ id }) => {
      const characters = getCharacters(id)
      expect(characters.length).toBeGreaterThanOrEqual(5)
      expect(characters.length).toBeLessThanOrEqual(10)
      expect(new Set(characters.map((character) => character.id)).size).toBe(
        characters.length,
      )

      for (const character of characters) {
        expect(character.name.trim()).not.toBe("")
        expect(character.description.trim()).not.toBe("")
        const file = join(
          process.cwd(),
          "public/images/characters",
          `${character.id}.webp`,
        )
        expect(existsSync(file), file).toBe(true)
      }
    },
  )
})
