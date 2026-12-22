"use client"

import { type ReactNode, useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import classNames from "classnames"

import { useBaseId } from "@/shared/lib/useBaseId"
import { useFloatingPosition } from "@/shared/lib/useFloatingPosition"

import "./Popover.scss"

interface PopoverProps {
  className?: string
  panelClassName?: string
  label: string
  placement?: "top" | "bottom"
  trigger: ReactNode
  children: ReactNode
}

interface PopoverAnchor {
  rect: DOMRect
  container: HTMLElement
}

const Popover = ({
  className,
  panelClassName,
  label,
  placement = "top",
  trigger,
  children,
}: PopoverProps) => {
  const panelId = useBaseId()
  const [isOpen, setIsOpen] = useState(false)
  const [anchor, setAnchor] = useState<PopoverAnchor | null>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLSpanElement>(null)

  useFloatingPosition({
    anchor: anchor?.rect ?? null,
    panelRef,
    placement,
    isOpen,
  })

  const openPanel = () => {
    const button = buttonRef.current
    if (!button) return

    setAnchor({
      rect: button.getBoundingClientRect(),
      container: button.closest("dialog[open]") ?? document.body,
    })

    setIsOpen(true)
  }

  const togglePanel = () => {
    if (isOpen) setIsOpen(false)
    else openPanel()
  }

  useEffect(() => {
    if (!isOpen) return

    const closePanel = () => setIsOpen(false)

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target

      if (!(target instanceof Node)) return

      if (
        buttonRef.current?.contains(target) ||
        panelRef.current?.contains(target)
      ) {
        return
      }

      closePanel()
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return

      event.preventDefault()
      closePanel()
    }

    const handleScroll = (event: Event) => {
      const target = event.target

      if (target instanceof Node && panelRef.current?.contains(target)) {
        return
      }

      closePanel()
    }

    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    window.addEventListener("scroll", handleScroll, true)
    window.addEventListener("resize", closePanel)

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("scroll", handleScroll, true)
      window.removeEventListener("resize", closePanel)
    }
  }, [isOpen])

  return (
    <span
      className={classNames(className, "popover", {
        [`popover--${placement}`]: placement,
      })}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") openPanel()
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setIsOpen(false)
      }}
    >
      <button
        className="popover__button"
        type="button"
        aria-label={label}
        aria-expanded={isOpen}
        aria-describedby={isOpen ? panelId : undefined}
        onPointerUp={(event) => {
          if (event.pointerType === "touch" || event.pointerType === "pen") {
            togglePanel()
          }
        }}
        onClick={(event) => {
          if (event.detail === 0) {
            togglePanel()
          }
        }}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) {
            openPanel()
          }
        }}
        onBlur={() => setIsOpen(false)}
        ref={buttonRef}
      >
        {trigger}
      </button>
      {anchor &&
        createPortal(
          <span
            className={classNames("popover__panel", panelClassName, {
              "popover__panel--open": isOpen,
            })}
            id={panelId}
            role="tooltip"
            aria-hidden={!isOpen}
            ref={panelRef}
          >
            <div className="popover__content">{children}</div>
          </span>,
          anchor.container,
        )}
    </span>
  )
}

export default Popover
