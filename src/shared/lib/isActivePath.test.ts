import { describe, expect, it } from "vitest"

import { isActivePath } from "./isActivePath"

describe("isActivePath", () => {
  it.each([
    ["/", "/", true],
    ["/catalog", "/", false],
    ["/catalog", "/catalog", true],
    ["/catalog/k-on", "/catalog", true],
    ["/catalog-news", "/catalog", false],
    ["/news", "/catalog", false],
  ])("pathname %s, href %s → %s", (pathname, href, expected) => {
    expect(isActivePath(pathname, href)).toBe(expected)
  })
})
