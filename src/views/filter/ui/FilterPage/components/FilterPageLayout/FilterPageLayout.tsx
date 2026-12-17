"use client"

import { type ReactNode, useEffect, useRef, useState } from "react"

import { type Filter, SortMenu } from "@/features/filter"
import Button from "@/shared/ui/Button"

import "./FilterPageLayout.scss"

interface FilterPageLayoutProps {
  title: string
  filter: Filter
  filterForm: ReactNode
  viewSwitcher: ReactNode
  children: ReactNode
}

const FilterPageLayout = ({
  title,
  filter,
  filterForm,
  viewSwitcher,
  children,
}: FilterPageLayoutProps) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const filterButtonRef = useRef<HTMLButtonElement>(null)
  const filterDialogRef = useRef<HTMLDialogElement>(null)
  const closeAnimationRef = useRef<Animation | null>(null)

  const closeFilter = () => {
    const dialog = filterDialogRef.current
    if (!dialog?.open || closeAnimationRef.current) return

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof dialog.animate !== "function"
    ) {
      dialog.close()
      return
    }

    const { opacity, translate } = getComputedStyle(dialog)
    const animation = dialog.animate(
      [
        { opacity, translate },
        { opacity: 0, translate: "50%" },
      ],
      { duration: 250, easing: "ease-in", fill: "forwards" },
    )
    closeAnimationRef.current = animation
    animation.onfinish = () => dialog.close()
  }

  useEffect(() => {
    if (!isFilterOpen) return

    const closeOnDesktop = () => {
      if (filterButtonRef.current?.getClientRects().length === 0) {
        filterDialogRef.current?.close()
      }
    }

    window.addEventListener("resize", closeOnDesktop)
    return () => {
      window.removeEventListener("resize", closeOnDesktop)
      closeAnimationRef.current?.cancel()
      closeAnimationRef.current = null
    }
  }, [isFilterOpen])

  return (
    <div className="filter-page container">
      <section className="filter-page__results section">
        <header className="filter-page-layout__top">
          <h1 className="filter-page-layout__title h3">{title}</h1>
          <div className="filter-page-layout__view-switcher">
            {viewSwitcher}
          </div>
          <Button
            className="filter-page__filter-toggle"
            variant="black-06"
            label="Фильтр"
            iconName="filter"
            hasFillIcon
            isExpanded={isFilterOpen}
            controls="catalog-filter"
            ref={filterButtonRef}
            onClick={() => {
              filterDialogRef.current?.showModal()
              setIsFilterOpen(true)
            }}
          />
          <SortMenu filter={filter} mobileLabel="Сортировка" />
        </header>
        {children}
      </section>
      <dialog
        ref={filterDialogRef}
        className="filter-page__settings"
        id="catalog-filter"
        aria-label="Фильтры каталога"
        onClose={() => setIsFilterOpen(false)}
        onCancel={(event) => {
          event.preventDefault()
          closeFilter()
        }}
        onSubmit={closeFilter}
      >
        <header className="filter-page__settings-header visible-tablet">
          <h2 className="h3">Фильтр</h2>
          <Button
            className="modal-close-button"
            variant="black-06"
            label="Закрыть фильтры"
            iconName="close"
            isLabelHidden
            onClick={closeFilter}
          />
        </header>
        {filterForm}
      </dialog>
    </div>
  )
}

export default FilterPageLayout
