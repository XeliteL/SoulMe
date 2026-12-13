import Help from "@/shared/ui/Help"

import type { Filter } from "../../../../model/filterSchema"
import RangeFieldset from "./components/RangeFieldset"

interface FilterRangesProps {
  filter: Filter
}

const FilterRanges = ({ filter }: FilterRangesProps) => {
  const maxYear = new Date().getFullYear() + 1

  return (
    <>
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
    </>
  )
}

export default FilterRanges
