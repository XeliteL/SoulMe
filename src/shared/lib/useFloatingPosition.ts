import { type RefObject, useLayoutEffect } from "react"

interface UseFloatingPositionProps {
  anchor: DOMRect | null
  panelRef: RefObject<HTMLElement | null>
  placement: "top" | "bottom" | "left" | "right"
  isOpen: boolean
  gap?: number
  edgeOffset?: number
}

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(value, max))

export const useFloatingPosition = ({
  anchor,
  panelRef,
  placement,
  isOpen,
  gap = 10,
  edgeOffset = 10,
}: UseFloatingPositionProps) => {
  useLayoutEffect(() => {
    const panel = panelRef.current
    if (!isOpen || !anchor || !panel) return

    const isVertical = placement === "top" || placement === "bottom"

    const { width, height } = panel.getBoundingClientRect()

    const viewportWidth = document.documentElement.clientWidth
    const viewportHeight = window.innerHeight

    const centerX = anchor.left + anchor.width / 2
    const centerY = anchor.top + anchor.height / 2

    const centeredLeft = clamp(
      centerX - width / 2,
      edgeOffset,
      viewportWidth - width - edgeOffset,
    )

    const centeredTop = clamp(
      centerY - height / 2,
      edgeOffset,
      viewportHeight - height - edgeOffset,
    )

    const spaceAbove = anchor.top - gap - edgeOffset
    const spaceBelow = viewportHeight - anchor.bottom - gap - edgeOffset
    const spaceLeft = anchor.left - gap - edgeOffset
    const spaceRight = viewportWidth - anchor.right - gap - edgeOffset

    const showAbove =
      placement === "top"
        ? spaceAbove >= height || spaceAbove >= spaceBelow
        : spaceBelow < height && spaceAbove > spaceBelow

    const showLeft =
      placement === "left"
        ? spaceLeft >= width || spaceLeft >= spaceRight
        : spaceRight < width && spaceLeft > spaceRight

    const preferredLeft = showLeft
      ? anchor.left - width - gap
      : anchor.right + gap

    const preferredTop = showAbove
      ? anchor.top - height - gap
      : anchor.bottom + gap

    const left = isVertical
      ? centeredLeft
      : clamp(preferredLeft, edgeOffset, viewportWidth - width - edgeOffset)

    const top = isVertical
      ? clamp(preferredTop, edgeOffset, viewportHeight - height - edgeOffset)
      : clamp(anchor.top, edgeOffset, viewportHeight - height - edgeOffset)

    panel.style.left = `${left}px`
    panel.style.top = `${top}px`

    panel.dataset.placement = isVertical
      ? showAbove
        ? "top"
        : "bottom"
      : showLeft
        ? "left"
        : "right"

    const arrowX = clamp(centerX - left, 16, width - 16)

    panel.style.setProperty("--arrow-x", `${arrowX}px`)
  }, [anchor, panelRef, placement, isOpen, gap, edgeOffset])
}
