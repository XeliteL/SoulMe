import { afterEach, describe, expect, it, vi } from "vitest"

import { useFloatingPosition } from "./useFloatingPosition"

import { cleanup, renderHook } from "@testing-library/react"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe("useFloatingPosition", () => {
  it.each([
    ["top", 140, 100, "top", 100, 50],
    ["bottom", 140, 100, "bottom", 100, 130],
    ["top", 0, 5, "bottom", 10, 35],
    ["bottom", 280, 270, "top", 190, 220],
    ["left", 140, 100, "left", 30, 100],
    ["right", 140, 100, "right", 170, 100],
    ["left", 0, 5, "right", 30, 10],
    ["right", 280, 270, "left", 170, 250],
  ] as const)(
    "positions %s near (%i, %i) on the %s side",
    (placement, x, y, side, left, top) => {
      vi.stubGlobal("innerHeight", 300)
      vi.spyOn(document.documentElement, "clientWidth", "get").mockReturnValue(
        300,
      )
      const panel = document.createElement("div")
      vi.spyOn(panel, "getBoundingClientRect").mockReturnValue(
        new DOMRect(0, 0, 100, 40),
      )

      renderHook(() =>
        useFloatingPosition({
          anchor: new DOMRect(x, y, 20, 20),
          panelRef: { current: panel },
          placement,
          isOpen: true,
        }),
      )

      expect(panel.dataset.placement).toBe(side)
      expect(panel.style.left).toBe(`${left}px`)
      expect(panel.style.top).toBe(`${top}px`)
    },
  )
})
