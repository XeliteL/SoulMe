"use client"

import { useState, useTransition } from "react"
import classNames from "classnames"
import Form from "next/form"
import { useRouter } from "next/navigation"

import { genreKeys, genreLabels, tagKeys, tagLabels } from "@/entities/anime"
import Button from "@/shared/ui/Button"

import { buildFilterHref, FILTER_PATH } from "../../lib/buildFilterHref"
import { parseFilterFormData } from "../../lib/parseFilterFormData"
import type { Filter } from "../../model/filterSchema"
import FilterCheckboxes from "./components/FilterCheckboxes"
import FilterRanges from "./components/FilterRanges"
import FilterSlide from "./components/FilterSlide"
import PanelButton from "./components/PanelButton"
import RandomAnimeButton from "./components/RandomAnimeButton"
import { renderOptionInputs } from "./lib/renderOptionInputs"
import { useFilterOptions } from "./lib/useFilterOptions"

import "./FilterForm.scss"

interface FilterFormProps {
  animeIds: string[]
  filter: Filter
}

const FilterForm = ({ animeIds, filter }: FilterFormProps) => {
  const preservedKeys = ["view", "sort", "order", "search"] as const
  const genres = useFilterOptions({
    keys: genreKeys,
    labels: genreLabels,
    included: filter.genre,
    excluded: filter.excludeGenre,
    strict: filter.match === "all",
  })
  const tags = useFilterOptions({
    keys: tagKeys,
    labels: tagLabels,
    included: filter.tag,
    excluded: filter.excludeTag,
    strict: filter.tagMatch === "all",
  })
  const router = useRouter()
  const [screen, setScreen] = useState<"main" | "genres" | "tags">("main")
  const [resetKey, setResetKey] = useState(0)
  const [isPending, startTransition] = useTransition()
  const resetHref = buildFilterHref({
    view: filter.view,
    sort: filter.sort,
    order: filter.order,
  })
  const hasAppliedFilters = buildFilterHref(filter) !== resetHref

  return (
    <Form
      className={classNames("filter-form", {
        "filter-form--pending": isPending,
      })}
      action={FILTER_PATH}
      onSubmit={(event) => {
        event.preventDefault()

        const formData = new FormData(event.currentTarget)
        const nextFilter = parseFilterFormData(formData)
        const href = buildFilterHref(nextFilter)

        startTransition(() => {
          router.push(href, { scroll: false })
        })
      }}
      onReset={() => {
        genres.reset()
        tags.reset()
        setResetKey((current) => current + 1)
      }}
    >
      {preservedKeys.map((name) => {
        const value = filter[name]

        return value === undefined ? null : (
          <input key={name} type="hidden" name={name} value={value} />
        )
      })}
      {renderOptionInputs(genreKeys, genres.states, {
        includeName: "genre",
        excludeName: "excludeGenre",
        matchName: "match",
        isStrict: genres.isStrict,
      })}
      {renderOptionInputs(tagKeys, tags.states, {
        includeName: "tag",
        excludeName: "excludeTag",
        matchName: "tagMatch",
        isStrict: tags.isStrict,
      })}
      <div
        className={classNames("filter-form__main", {
          "filter-form__main--inactive": screen !== "main",
        })}
        inert={screen !== "main"}
      >
        <div className="filter-form__actions">
          <PanelButton
            label={`Жанры · ${genres.summary}`}
            onClick={() => setScreen("genres")}
          />
          <PanelButton
            label={`Теги · ${tags.summary}`}
            onClick={() => setScreen("tags")}
          />
          <FilterRanges filter={filter} />
          <FilterCheckboxes filter={filter} />
        </div>
        <div className="filter-form__button-container">
          <Button
            className="filter-form__button"
            href={hasAppliedFilters ? resetHref : undefined}
            type={hasAppliedFilters ? undefined : "reset"}
            variant="black-06"
            label="Сбросить"
          />
          <Button
            className="filter-form__button"
            label="Применить"
            type="submit"
          />
          <RandomAnimeButton
            className="filter-form__button"
            animeIds={animeIds}
          />
        </div>
      </div>
      <FilterSlide
        key={`genres-${resetKey}`}
        isActive={screen === "genres"}
        label="Жанры"
        options={genres.options}
        placeholder="жанрам"
        isStrict={genres.isStrict}
        onBack={() => setScreen("main")}
        onReset={genres.reset}
        onStrictChange={genres.setIsStrict}
      />
      <FilterSlide
        key={`tags-${resetKey}`}
        isActive={screen === "tags"}
        label="Теги"
        options={tags.options}
        placeholder="тегам"
        isStrict={tags.isStrict}
        onBack={() => setScreen("main")}
        onReset={tags.reset}
        onStrictChange={tags.setIsStrict}
      />
    </Form>
  )
}

export default FilterForm
