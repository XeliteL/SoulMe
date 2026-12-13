"use client"

import { useState, useTransition } from "react"
import classNames from "classnames"
import Form from "next/form"
import { useRouter } from "next/navigation"

import {
  ageRatingKeys,
  ageRatings,
  genreKeys,
  genreLabels,
  tagKeys,
  tagLabels,
  typeKeys,
  typeLabels,
} from "@/entities/anime"
import Button from "@/shared/ui/Button"
import Help from "@/shared/ui/Help"

import { episodeRangeKeys, episodeRanges } from "../../config/episodeRanges"
import { statusKeys, statusOptions } from "../../config/statusOptions"
import { buildFilterHref } from "../../lib/buildFilterHref"
import type { Filter } from "../../model/filterSchema"
import CheckboxFieldset from "./components/CheckboxFieldset"
import FilterSlide from "./components/FilterSlide"
import PanelButton from "./components/PanelButton"
import RandomAnimeButton from "./components/RandomAnimeButton"
import RangeFieldset from "./components/RangeFieldset"
import { createOptionStates } from "./lib/createOptionStates"
import { getSelectionSummary } from "./lib/getSelectionSummary"
import { renderOptionInputs } from "./lib/renderOptionInputs"

import "./FilterForm.scss"

interface FilterFormProps {
  animeIds: string[]
  filter: Filter
}

const FilterForm = ({ animeIds, filter }: FilterFormProps) => {
  const maxYear = new Date().getFullYear() + 1
  const preservedKeys = ["view", "sort", "order", "search"] as const
  const router = useRouter()
  const [screen, setScreen] = useState<"main" | "genres" | "tags">("main")
  const [genreStates, setGenreStates] = useState(() =>
    createOptionStates(filter.genre, filter.excludeGenre),
  )
  const [tagStates, setTagStates] = useState(() =>
    createOptionStates(filter.tag, filter.excludeTag),
  )
  const [isGenreStrict, setIsGenreStrict] = useState(filter.match === "all")
  const [isTagStrict, setIsTagStrict] = useState(filter.tagMatch === "all")
  const [resetKey, setResetKey] = useState(0)
  const [isPending, startTransition] = useTransition()
  const resetHref = buildFilterHref({
    view: filter.view,
    sort: filter.sort,
    order: filter.order,
  })
  const hasAppliedFilters = buildFilterHref(filter) !== resetHref
  const resetGenres = () => {
    setGenreStates({})
    setIsGenreStrict(false)
  }
  const resetTags = () => {
    setTagStates({})
    setIsTagStrict(false)
  }

  return (
    <Form
      className={classNames("filter-form", {
        "filter-form--pending": isPending,
      })}
      action="/anime/filter"
      onSubmit={(event) => {
        event.preventDefault()

        const params = new URLSearchParams()
        for (const [name, value] of new FormData(event.currentTarget)) {
          if (typeof value === "string" && value !== "") {
            params.append(name, value)
          }
        }

        const query = params.toString()
        startTransition(() => {
          router.push(query ? `/anime/filter?${query}` : "/anime/filter", {
            scroll: false,
          })
        })
      }}
      onReset={() => {
        resetTags()
        resetGenres()
        setResetKey((current) => current + 1)
      }}
    >
      {preservedKeys.map((name) => {
        const value = filter[name]

        return value === undefined ? null : (
          <input key={name} type="hidden" name={name} value={value} />
        )
      })}
      {renderOptionInputs(genreKeys, genreStates, {
        includeName: "genre",
        excludeName: "excludeGenre",
        matchName: "match",
        isStrict: isGenreStrict,
      })}
      {renderOptionInputs(tagKeys, tagStates, {
        includeName: "tag",
        excludeName: "excludeTag",
        matchName: "tagMatch",
        isStrict: isTagStrict,
      })}
      <div
        className={classNames("filter-form__main", {
          "filter-form__main--inactive": screen !== "main",
        })}
        inert={screen !== "main"}
      >
        <div className="filter-form__actions">
          <PanelButton
            label={`Жанры · ${getSelectionSummary(Object.values(genreStates))}`}
            onClick={() => setScreen("genres")}
          />
          <PanelButton
            label={`Теги · ${getSelectionSummary(Object.values(tagStates))}`}
            onClick={() => setScreen("tags")}
          />
          <RangeFieldset
            legend="Год релиза"
            names={["yearFrom", "yearTo"]}
            ariaLabels={["Год от", "Год до"]}
            defaultValues={[filter.yearFrom, filter.yearTo]}
            min={1959}
            max={maxYear}
          />
          <RangeFieldset
            legend="Рейтинг"
            names={["ratingFrom", "ratingTo"]}
            ariaLabels={["Рейтинг от", "Рейтинг до"]}
            defaultValues={[filter.ratingFrom, filter.ratingTo]}
            min={0}
            max={10}
            step={0.01}
            stepCount={10}
          />
          <RangeFieldset
            legend="Количество рецензий"
            names={["reviewsFrom", "reviewsTo"]}
            ariaLabels={["Количество рецензий от", "Количество рецензий до"]}
            defaultValues={[filter.reviewsFrom, filter.reviewsTo]}
            min={0}
          />
          <RangeFieldset
            legend="Длительность, мин"
            help={
              <Help
                label="Пояснение к диапозону выбора времени тайтла"
                variant="solo"
                text="Применяется только к тайтлам с указанной длительностью"
              />
            }
            names={["durationFrom", "durationTo"]}
            ariaLabels={[
              "Длительность от, в минутах",
              "Длительность до, в минутах",
            ]}
            defaultValues={[filter.durationFrom, filter.durationTo]}
            min={1}
          />
          <CheckboxFieldset
            legend="Тип"
            name="type"
            options={typeKeys.map((value) => ({
              value,
              label: typeLabels[value],
            }))}
            selectedValues={filter.type}
          />
          <CheckboxFieldset
            legend="Статус"
            name="status"
            options={statusKeys.map((value) => ({
              value,
              label: statusOptions[value],
              help: value === "recent" && (
                <Help
                  label="Пояснение к статусу недавно"
                  variant="solo"
                  text="Аниме вышедшие за последние полгода"
                />
              ),
            }))}
            selectedValues={filter.status}
          />
          <CheckboxFieldset
            legend="Количество серий"
            help={
              <Help
                label="Пояснение к количеству серий"
                information={Object.values(episodeRanges)}
              />
            }
            name="episodes"
            options={episodeRangeKeys.map((value) => ({
              value,
              label: episodeRanges[value].label,
            }))}
            selectedValues={filter.episodes}
          />
          <CheckboxFieldset
            legend="Возрастной рейтинг"
            help={
              <Help
                label="Пояснение к возрастным рейтингам"
                information={Object.values(ageRatings)}
              />
            }
            name="age"
            options={ageRatingKeys.map((value) => ({
              value,
              label: ageRatings[value].label,
            }))}
            selectedValues={filter.age}
          />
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
        options={genreKeys.map((id) => ({
          id,
          label: genreLabels[id],
          state: genreStates[id] ?? "none",
          setState: (state) =>
            setGenreStates((current) => ({ ...current, [id]: state })),
        }))}
        placeholder="жанрам"
        isStrict={isGenreStrict}
        onBack={() => setScreen("main")}
        onReset={resetGenres}
        onStrictChange={setIsGenreStrict}
      />
      <FilterSlide
        key={`tags-${resetKey}`}
        isActive={screen === "tags"}
        label="Теги"
        options={tagKeys.map((id) => ({
          id,
          label: tagLabels[id],
          state: tagStates[id] ?? "none",
          setState: (state) =>
            setTagStates((current) => ({ ...current, [id]: state })),
        }))}
        placeholder="тегам"
        isStrict={isTagStrict}
        onBack={() => setScreen("main")}
        onReset={resetTags}
        onStrictChange={setIsTagStrict}
      />
    </Form>
  )
}

export default FilterForm
