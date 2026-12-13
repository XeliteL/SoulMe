import { afterEach, describe, expect, it } from "vitest"

import { useFilterOptions } from "./useFilterOptions"

import { act, cleanup, renderHook } from "@testing-library/react"

afterEach(cleanup)

const genres = {
  keys: ["comedy", "horror", "action"],
  labels: { comedy: "Комедия", horror: "Хоррор", action: "Экшен" },
} as const

describe("useFilterOptions", () => {
  it("restores included, excluded and unselected options", () => {
    const { result } = renderHook(() =>
      useFilterOptions({
        ...genres,
        included: ["comedy"],
        excluded: ["horror"],
        strict: true,
      }),
    )

    expect(result.current.options).toMatchObject([
      { id: "comedy", label: "Комедия", state: "include" },
      { id: "horror", label: "Хоррор", state: "exclude" },
      { id: "action", label: "Экшен", state: "none" },
    ])
    expect(result.current.isStrict).toBe(true)
  })

  it("updates the summary as options change state", () => {
    const { result } = renderHook(() => useFilterOptions(genres))

    act(() => {
      result.current.options[0].setState("include")
      result.current.options[1].setState("exclude")
    })
    expect(result.current.summary).toBe("выбрано: 1, исключено: 1")

    act(() => result.current.options[0].setState("exclude"))
    expect(result.current.summary).toBe("исключено: 2")
  })

  it("clears selections and strict matching on reset", () => {
    const { result } = renderHook(() =>
      useFilterOptions({
        ...genres,
        included: ["action"],
        excluded: ["horror"],
      }),
    )
    act(() => result.current.setIsStrict(true))
    expect(result.current.isStrict).toBe(true)

    act(() => result.current.reset())
    expect(result.current.states).toEqual({})
    expect(result.current.summary).toBe("Любые")
    expect(result.current.isStrict).toBe(false)
  })
})
