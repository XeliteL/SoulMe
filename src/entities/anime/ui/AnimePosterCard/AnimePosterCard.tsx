"use client"

import { type ReactNode, useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import classNames from "classnames"
import Image from "next/image"
import Link from "next/link"

import { useFloatingPosition } from "@/shared/lib/useFloatingPosition"

import { typeLabels } from "../../config/typeLabels"
import { getAnimeHref } from "../../lib/getHref"
import type { Anime } from "../../model/types"
import AnimePosterBadges from "../AnimePosterBadges"
import AnimePosterPreview from "./components/AnimePosterPreview"

import "./AnimePosterCard.scss"

const POSTER_WIDTH = 324
const POSTER_HEIGHT = 452

type AnimePosterCardProps = Anime & {
  isFavorite?: boolean
  actions?: ReactNode
}

interface AnimePosterCardAnchor {
  rect: DOMRect
  container: HTMLElement
}

const OPEN_DELAY = 400
const CLOSE_DELAY = 200

const AnimePosterCard = ({
  isFavorite,
  actions,
  ...anime
}: AnimePosterCardProps) => {
  const { id, title, imgSrc, type, rating, status } = anime

  const [isOpen, setIsOpen] = useState(false)
  const [anchor, setAnchor] = useState<AnimePosterCardAnchor | null>(null)
  const cardRef = useRef<HTMLElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const openTimerRef = useRef<number | null>(null)
  const closeTimerRef = useRef<number | null>(null)

  useFloatingPosition({
    anchor: anchor?.rect ?? null,
    panelRef,
    placement: "right",
    isOpen,
    gap: 8,
  })

  const openPanel = () => {
    const card = cardRef.current
    if (!card) return

    setAnchor({
      rect: card.getBoundingClientRect(),
      container: card.closest("dialog[open]") ?? document.body,
    })

    setIsOpen(true)
  }

  const scheduleOpen = () => {
    if (closeTimerRef.current !== null)
      window.clearTimeout(closeTimerRef.current)

    if (isOpen) return

    openTimerRef.current = window.setTimeout(openPanel, OPEN_DELAY)
  }

  const scheduleClose = () => {
    if (openTimerRef.current !== null) window.clearTimeout(openTimerRef.current)

    closeTimerRef.current = window.setTimeout(() => {
      setIsOpen(false)
    }, CLOSE_DELAY)
  }

  useEffect(() => {
    if (!isOpen) return

    const closePanel = () => setIsOpen(false)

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

    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [isOpen])

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null)
        window.clearTimeout(openTimerRef.current)

      if (closeTimerRef.current !== null)
        window.clearTimeout(closeTimerRef.current)
    }
  }, [])

  return (
    <article
      className="anime-poster-card"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") scheduleOpen()
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") scheduleClose()
      }}
      onBlur={(event) => {
        const target = event.relatedTarget

        if (
          cardRef.current?.contains(target) ||
          panelRef.current?.contains(target)
        ) {
          return
        }

        scheduleClose()
      }}
      onFocus={() => {
        if (closeTimerRef.current !== null)
          window.clearTimeout(closeTimerRef.current)

        if (!isOpen) openPanel()
      }}
      ref={cardRef}
    >
      <div className="anime-poster-card__image-container">
        <AnimePosterBadges
          status={status}
          rating={rating}
          isFavorite={isFavorite}
        />
        <Image
          className="anime-poster-card__image"
          src={imgSrc}
          width={POSTER_WIDTH}
          height={POSTER_HEIGHT}
          sizes="(max-width: 480px) 50vw, 240px"
          quality={90}
          alt=""
        />
      </div>
      <div className="anime-poster-card__description">
        <h3 className="anime-poster-card__title h5">
          <Link className="anime-poster-card__link" href={getAnimeHref(id)}>
            {title}
          </Link>
        </h3>
        <div className="anime-poster-card__type">{typeLabels[type]}</div>
      </div>
      {anchor &&
        createPortal(
          <div
            className={classNames("anime-poster-card__panel", {
              "anime-poster-card__panel--open": isOpen,
            })}
            ref={panelRef}
          >
            <AnimePosterPreview {...anime} actions={actions} />
          </div>,
          anchor.container,
        )}
    </article>
  )
}

export default AnimePosterCard
