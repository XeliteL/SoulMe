"use client"

import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import classNames from "classnames"

import { useBaseId } from "@/shared/lib/useBaseId"
import Icon from "@/shared/ui/Icon"

import { useHelpPosition } from "./lib/useHelpPosition"

import "./Help.scss"

interface BaseHelpProps {
  className?: string
  label: string
  placement?: "top" | "bottom"
}

type HelpProps = BaseHelpProps &
  (
    | {
        variant: "solo"
        text: string
        information?: never
      }
    | {
        variant?: ""
        information: {
          label: string
          description: string
        }[]
        text?: never
      }
  )

interface HelpAnchor {
  rect: DOMRect
  container: HTMLElement
}

const Help = ({
  className,
  label,
  variant = "",
  placement = "top",
  text,
  information = [],
}: HelpProps) => {
  const panelId = useBaseId()
  const [isOpen, setIsOpen] = useState(false)
  const [anchor, setAnchor] = useState<HelpAnchor | null>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLSpanElement>(null)

  useHelpPosition({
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
      className={classNames(className, "help", {
        "help--solo": variant === "solo",
        "help--bottom": placement === "bottom",
      })}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") openPanel()
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setIsOpen(false)
      }}
    >
      <button
        className="help__button"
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
        onBlur={() => setIsOpen(false)}
        ref={buttonRef}
      >
        <Icon className="help__icon" name="information" />
      </button>
      {anchor &&
        createPortal(
          <span
            className={classNames("help__panel", {
              "help__panel--open": isOpen,
              "help__panel--solo": variant === "solo",
            })}
            id={panelId}
            role="tooltip"
            aria-hidden={!isOpen}
            ref={panelRef}
          >
            {variant === "solo"
              ? text
              : information.map((item) => (
                  <span key={item.label}>
                    <strong>{item.label}</strong> - {item.description}
                  </span>
                ))}
          </span>,
          anchor.container,
        )}
    </span>
  )
}

export default Help
