"use client"

import { useId, useLayoutEffect } from "react"
import classNames from "classnames"

import Button from "@/shared/ui/Button"
import Icon from "@/shared/ui/Icon"

import {
  bookmarkView,
  bookmarkViewKeys,
  getBookmarkView,
  toBookmark,
} from "../../model/bookmarks"
import { useBookmarkMenu } from "./lib/useBookmarkMenu"

import "./BookmarkMenu.scss"

interface BookmarkMenuProps {
  className?: string
  animeId: string
  variant?: "" | "compact"
  backgroundColor?: "black-06" | "black-07" | "black-09"
}

const BookmarkMenu = ({
  className,
  variant,
  backgroundColor = "black-06",
}: BookmarkMenuProps) => {
  const panelId = useId()
  const isCompact = variant === "compact"
  const {
    rootRef,
    buttonRef,
    dropdownRef,
    isExpanded,
    toggle,
    handleKeyDown,
    handlePanelClick,
    bookmark,
    setBookmark,
    handleMainClick,
  } = useBookmarkMenu()

  useLayoutEffect(() => {
    const panel = dropdownRef.current
    const button = buttonRef.current

    if (!isCompact || !panel || !button) return

    if (!isExpanded) {
      if (!panel.matches(":popover-open")) return

      let cancelled = false

      const animations = panel.getAnimations()

      void Promise.allSettled(
        animations.map((animation) => animation.finished),
      ).then(() => {
        if (!cancelled) panel.hidePopover()
      })

      return () => {
        cancelled = true
      }
    }

    panel.showPopover()

    const updatePosition = () => {
      const { bottom, left, width } = button.getBoundingClientRect()

      panel.style.top = `${bottom + 8}px`
      panel.style.left = `${left + width / 2}px`
    }

    updatePosition()

    window.addEventListener("scroll", updatePosition, true)
    window.addEventListener("resize", updatePosition)

    return () => {
      window.removeEventListener("scroll", updatePosition, true)
      window.removeEventListener("resize", updatePosition)
    }
  }, [isCompact, isExpanded, dropdownRef, buttonRef])

  const currentView = bookmark && getBookmarkView(bookmark)
  const main = currentView
    ? bookmarkView[currentView]
    : { label: "Добавить в закладки", iconName: "plus" as const }

  return (
    <div
      className={classNames(
        className,
        "bookmark-menu",
        `bookmark-menu--${backgroundColor}`,
        {
          "is-compact": isCompact,
        },
      )}
      ref={rootRef}
      onKeyDown={handleKeyDown}
    >
      {isCompact ? (
        <Button
          type="button"
          variant={backgroundColor}
          iconName={main.iconName}
          label={currentView ? main.label : "Выбрать маркер"}
          isLabelHidden
          isExpanded={isExpanded}
          controls={panelId}
          ref={buttonRef}
          onClick={toggle}
        />
      ) : (
        <div className="bookmark-menu__buttons">
          <button
            className="bookmark-menu__main"
            type="button"
            onClick={handleMainClick}
          >
            <Icon name={main.iconName} />
            {main.label}
          </button>
          <button
            className="bookmark-menu__toggle"
            type="button"
            aria-label="Выбрать папку"
            aria-expanded={isExpanded}
            aria-controls={panelId}
            ref={buttonRef}
            onClick={toggle}
          >
            <Icon name="chevron-down" hasFill />
          </button>
        </div>
      )}
      <div
        className={classNames("bookmark-menu__panel", {
          "is-expanded": isExpanded,
        })}
        id={panelId}
        ref={dropdownRef}
        popover={isCompact ? "manual" : undefined}
        onClick={handlePanelClick}
      >
        <ul className="bookmark-menu__list">
          {bookmarkViewKeys.map((view) => {
            const isCurrent = view === currentView

            return (
              <li key={view}>
                <button
                  className="bookmark-menu__item"
                  type="button"
                  aria-current={isCurrent ? "true" : undefined}
                  onClick={() =>
                    setBookmark(isCurrent ? null : toBookmark(view))
                  }
                >
                  <Icon name={bookmarkView[view].iconName} />
                  {bookmarkView[view].label}
                  {isCurrent && (
                    <span className="visually-hidden">
                      , убрать из закладок
                    </span>
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export default BookmarkMenu
