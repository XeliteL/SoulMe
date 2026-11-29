import classNames from "classnames"

import type { TriState } from "@/shared/ui/TristateCheckbox"

import FilterOptionsPanel from "./components/FilterOptionsPanel"

import "./FilterSlide.scss"

interface FilterSlideProps {
  isActive: boolean
  label: string
  options: {
    id: string
    label: string
    state: TriState
    setState: (state: TriState) => void
  }[]
  placeholder?: string
  isStrict: boolean
  onBack: () => void
  onReset: () => void
  onStrictChange: (isStrict: boolean) => void
}

const FilterSlide = ({
  isActive,
  label,
  options,
  placeholder,
  isStrict,
  onBack,
  onReset,
  onStrictChange,
}: FilterSlideProps) => {
  return (
    <div
      className={classNames("filter-slide", {
        "filter-slide--active": isActive,
      })}
      inert={!isActive}
    >
      <FilterOptionsPanel
        label={label}
        options={options}
        placeholder={placeholder}
        isStrict={isStrict}
        onBack={onBack}
        onReset={onReset}
        onStrictChange={onStrictChange}
      />
    </div>
  )
}

export default FilterSlide
