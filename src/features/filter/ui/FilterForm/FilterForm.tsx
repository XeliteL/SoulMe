"use client"

import { useState } from "react"
import classNames from "classnames"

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
import type { TriState } from "@/shared/ui/TristateCheckbox"

import { episodeRangeKeys, episodeRanges } from "../../config/episodeRanges"
import { statusKeys, statusOptions } from "../../config/statusOptions"
import { buildFilterHref } from "../../lib/buildFilterHref"
import type { Filter } from "../../model/filterSchema"
import CheckboxFieldset from "./components/CheckboxFieldset"
import FilterOptionsPanel from "./components/FilterOptionsPanel"
import Help from "./components/Help"
import PanelButton from "./components/PanelButton"
import RandomAnimeButton from "./components/RandomAnimeButton"
import RangeFieldset from "./components/RangeFieldset"
import { renderOptionInputs } from "./lib/renderOptionInputs"

import "./FilterForm.scss"

function createOptionStates<T extends string>(
  included: readonly T[] = [],
  excluded: readonly T[] = [],
): Partial<Record<T, TriState>> {
  const states: Partial<Record<T, TriState>> = {}

  for (const id of included) states[id] = "include"
  for (const id of excluded) states[id] = "exclude"

  return states
}

interface FilterFormProps {
  animeIds: string[]
  filter: Filter
}

const FilterForm = ({ animeIds, filter }: FilterFormProps) => {
  const maxYear = new Date().getFullYear() + 1
  const preservedKeys = ["view", "sort", "order", "search"] as const
  const [screen, setScreen] = useState<"main" | "genres" | "tags">("main")
  const [genreStates, setGenreStates] = useState(() =>
    createOptionStates(filter.genre, filter.excludeGenre),
  )
  const [tagStates, setTagStates] = useState(() =>
    createOptionStates(filter.tag, filter.excludeTag),
  )
  const [isGenreStrict, setIsGenreStrict] = useState(filter.match === "all")
  const [isTagStrict, setIsTagStrict] = useState(filter.tagMatch === "all")

  return (
    <form className="filter-form">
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
          <PanelButton label="Жанры" onClick={() => setScreen("genres")} />
          <PanelButton label="Теги" onClick={() => setScreen("tags")} />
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
            href={buildFilterHref({
              view: filter.view,
              sort: filter.sort,
              order: filter.order,
            })}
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
      <div
        className={classNames("filter-form__panel-slide", {
          "filter-form__panel-slide--active": screen === "genres",
        })}
        inert={screen !== "genres"}
      >
        <FilterOptionsPanel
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
          onReset={() => setGenreStates({})}
          onStrictChange={setIsGenreStrict}
        />
      </div>
      <div
        className={classNames("filter-form__panel-slide", {
          "filter-form__panel-slide--active": screen === "tags",
        })}
        inert={screen !== "tags"}
      >
        <FilterOptionsPanel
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
          onReset={() => setTagStates({})}
          onStrictChange={setIsTagStrict}
        />
      </div>
    </form>
  )
}

export default FilterForm
