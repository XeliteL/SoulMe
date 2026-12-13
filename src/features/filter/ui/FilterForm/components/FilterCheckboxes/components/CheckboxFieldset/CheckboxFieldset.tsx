import type { ReactNode } from "react"

import Checkbox from "@/shared/ui/Checkbox"

import FilterFieldset from "../../../FilterFieldset"

import "./CheckboxFieldset.scss"

interface CheckboxFieldsetProps {
  legend: ReactNode
  help?: ReactNode
  name: string
  options: readonly {
    value: string
    label: ReactNode
    help?: ReactNode
  }[]
  selectedValues?: readonly string[]
}

const CheckboxFieldset = ({
  legend,
  help,
  name,
  options,
  selectedValues,
}: CheckboxFieldsetProps) => {
  return (
    <FilterFieldset legend={legend} help={help}>
      <ul
        className="checkbox-fieldset__list"
        style={{
          gridTemplateRows: `repeat(${Math.ceil(options.length / 2)}, auto)`,
        }}
      >
        {options.map(({ value, label, help }) => (
          <li className="checkbox-fieldset__item" key={value}>
            <Checkbox
              label={label}
              name={name}
              value={value}
              defaultChecked={selectedValues?.includes(value)}
            />
            {help}
          </li>
        ))}
      </ul>
    </FilterFieldset>
  )
}

export default CheckboxFieldset
