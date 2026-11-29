import { type ReactNode } from "react"

import "./FilterFieldset.scss"

interface FilterFieldsetProps {
  legend: ReactNode
  help?: ReactNode
  children: ReactNode
}

const FilterFieldset = ({ legend, help, children }: FilterFieldsetProps) => {
  return (
    <fieldset className="filter-fieldset">
      <legend>
        <span className="filter-fieldset__legend">
          {legend}
          {help}
        </span>
      </legend>
      <div className="filter-fieldset__children">{children}</div>
    </fieldset>
  )
}

export default FilterFieldset
