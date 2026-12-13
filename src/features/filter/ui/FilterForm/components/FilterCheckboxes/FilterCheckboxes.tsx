import {
  ageRatingKeys,
  ageRatings,
  typeKeys,
  typeLabels,
} from "@/entities/anime"
import Help from "@/shared/ui/Help"

import {
  episodeRangeKeys,
  episodeRanges,
} from "../../../../config/episodeRanges"
import { statusKeys, statusOptions } from "../../../../config/statusOptions"
import type { Filter } from "../../../../model/filterSchema"
import CheckboxFieldset from "./components/CheckboxFieldset"

interface FilterCheckboxesProps {
  filter: Filter
}

const FilterCheckboxes = ({ filter }: FilterCheckboxesProps) => {
  return (
    <>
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
    </>
  )
}

export default FilterCheckboxes
