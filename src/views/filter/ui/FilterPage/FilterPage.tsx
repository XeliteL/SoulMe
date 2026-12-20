import classNames from "classnames"
import Link from "next/link"

import { animeItems, AnimePosterCard, AnimeRowCard } from "@/entities/anime"
import { BookmarkMenu } from "@/features/bookmarks"
import {
  applyFilter,
  applySort,
  buildFilterHref,
  DEFAULT_VIEW,
  FilterForm,
  getCollectionTitle,
  parseFilter,
  SearchField,
  viewOptions,
  views,
} from "@/features/filter"
import Icon from "@/shared/ui/Icon"

import FilterPageLayout from "./components/FilterPageLayout"

import "./FilterPage.scss"

const FilterPage = async ({ searchParams }: PageProps<"/catalog/filter">) => {
  const filter = parseFilter(await searchParams)
  const items = applySort(applyFilter(animeItems, filter), filter)
  const title = getCollectionTitle(filter.collection) ?? "Каталог"
  const view = filter.view ?? DEFAULT_VIEW

  return (
    <FilterPageLayout
      title={title}
      filter={filter}
      filterForm={
        <FilterForm
          key={buildFilterHref(filter)}
          animeIds={items.map(({ id }) => id)}
          filter={filter}
        />
      }
      viewSwitcher={
        <nav className="filter-page__views" aria-label="Вид каталога">
          {views.map((option) => (
            <Link
              className="filter-page__view"
              href={buildFilterHref({ ...filter, view: option })}
              aria-current={option === view ? "true" : undefined}
              title={viewOptions[option].label}
              scroll={false}
              key={option}
            >
              <Icon name={viewOptions[option].iconName} hasFill></Icon>
              <span className="visually-hidden">
                {viewOptions[option].label}
              </span>
            </Link>
          ))}
        </nav>
      }
    >
      <SearchField filter={filter} className="filter-page__search" />
      {items.length > 0 ? (
        <ul
          className={classNames("filter-page__titles", {
            [`filter-page__titles--${view}`]: view,
          })}
        >
          {items.map((anime) => (
            <li key={anime.id}>
              {view === "list" ? (
                <AnimeRowCard {...anime} />
              ) : (
                <AnimePosterCard
                  {...anime}
                  actions={
                    <BookmarkMenu
                      animeId={anime.id}
                      backgroundColor="black-07"
                    />
                  }
                />
              )}
            </li>
          ))}
        </ul>
      ) : (
        <div className="filter-page__empty">
          <p className="filter-page__empty-title h5">
            {filter.search
              ? `По запросу «${filter.search}» ничего не нашлось`
              : "Ничего не нашлось"}
          </p>
          <p className="filter-page__empty-text">
            {filter.search
              ? "Проверьте написание или попробуйте оригинальное название"
              : "Попробуйте изменить фильтры"}
          </p>
        </div>
      )}
    </FilterPageLayout>
  )
}

export default FilterPage
