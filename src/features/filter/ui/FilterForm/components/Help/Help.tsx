"use client"

import { useRef, useState } from "react"
import { createPortal } from "react-dom"
import classNames from "classnames"

import Icon from "@/shared/ui/Icon"

import "./Help.scss"

interface HelpProps {
  className?: string
  label: string
  variant?: "" | "solo"
  placement?: "top" | "bottom"
  text?: string
  information?: { label: string; description: string }[]
}

const Help = ({
  className,
  label,
  variant = "",
  placement = "top",
  text,
  information = [],
}: HelpProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [anchor, setAnchor] = useState<DOMRect | null>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const openPanel = () => {
    const button = buttonRef.current
    if (!button) return

    setAnchor(button.getBoundingClientRect())
    setIsOpen(true)
  }

  const togglePanel = () => {
    if (isOpen) setIsOpen(false)
    else openPanel()
  }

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
            aria-hidden={!isOpen}
            style={{
              left: anchor.left + anchor.width / 2,
              ...(placement === "bottom"
                ? { top: anchor.bottom + 6 }
                : { bottom: window.innerHeight - anchor.top }),
            }}
          >
            {variant === "solo"
              ? text
              : information.map((item) => (
                  <span key={item.label}>
                    <strong>{item.label}</strong> - {item.description}
                  </span>
                ))}
          </span>,
          document.body,
        )}
    </span>
  )
}

export default Help
