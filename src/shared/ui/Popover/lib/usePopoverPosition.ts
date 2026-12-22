import { type RefObject, useLayoutEffect } from "react"

interface UsePopoverPositionProps {
  anchor: DOMRect | null
  panelRef: RefObject<HTMLSpanElement | null>
  placement: "top" | "bottom"
  isOpen: boolean
}

const GAP = 10
const EDGE_OFFSET = 10

export const usePopoverPosition = ({
  anchor,
  panelRef,
  placement,
  isOpen,
}: UsePopoverPositionProps) => {
  useLayoutEffect(() => {
    const panel = panelRef.current
    if (!isOpen || !anchor || !panel) return

    const { width, height } = panel.getBoundingClientRect()

    const viewportWidth = document.documentElement.clientWidth
    const viewportHeight = window.innerHeight

    const centerX = anchor.left + anchor.width / 2

    const left = Math.max(
      EDGE_OFFSET,
      Math.min(centerX - width / 2, viewportWidth - width - EDGE_OFFSET),
    )

    const spaceAbove = anchor.top - GAP - EDGE_OFFSET
    const spaceBelow = viewportHeight - anchor.bottom - GAP - EDGE_OFFSET

    const showAbove =
      placement === "top"
        ? spaceAbove >= height || spaceAbove >= spaceBelow
        : spaceBelow < height && spaceAbove > spaceBelow

    const preferredTop = showAbove
      ? anchor.top - height - GAP
      : anchor.bottom + GAP

    const top = Math.max(
      EDGE_OFFSET,
      Math.min(preferredTop, viewportHeight - height - EDGE_OFFSET),
    )

    panel.style.left = `${left}px`
    panel.style.top = `${top}px`

    panel.dataset.placement = showAbove ? "top" : "bottom"

    const arrowX = Math.max(16, Math.min(centerX - left, width - 16))

    panel.style.setProperty("--arrow-x", `${arrowX}px`)
  }, [anchor, panelRef, placement, isOpen])
}
