import type { ReactNode } from "react"

import FilterFieldset from "../../../FilterFieldset"
import RangeInput from "./components/RangeInput"

import "./RangeFieldset.scss"

interface RangeFieldsetProps {
  legend: string
  help?: ReactNode
  names: readonly [from: string, to: string]
  ariaLabels: readonly [from: string, to: string]
  defaultValues: readonly [from: number | undefined, to: number | undefined]
  min?: number
  max?: number
  step?: number
  stepCount?: number
}

const RangeFieldset = ({
  legend,
  help,
  names,
  ariaLabels,
  defaultValues,
  min,
  max,
  step,
  stepCount,
}: RangeFieldsetProps) => {
  return (
    <FilterFieldset legend={legend} help={help}>
      <div className="range-fieldset">
        <RangeInput
          className="range-fieldset__input"
          name={names[0]}
          ariaLabel={ariaLabels[0]}
          defaultValue={defaultValues[0]}
          min={min}
          max={max}
          step={step}
          stepCount={stepCount}
          placeholder="От"
        />
        <span aria-hidden="true"> — </span>
        <RangeInput
          className="range-fieldset__input"
          name={names[1]}
          ariaLabel={ariaLabels[1]}
          defaultValue={defaultValues[1]}
          min={min}
          max={max}
          step={step}
          stepCount={stepCount}
          placeholder="До"
        />
      </div>
    </FilterFieldset>
  )
}

export default RangeFieldset
