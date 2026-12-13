import { useState } from "react"

import type { TriState } from "@/shared/ui/TristateCheckbox"

import { createOptionStates } from "./createOptionStates"
import { getSelectionSummary } from "./getSelectionSummary"

interface UseFilterOptionsProps<T extends string> {
  keys: readonly T[]
  labels: Record<T, string>
  included?: readonly T[]
  excluded?: readonly T[]
  strict?: boolean
}

export function useFilterOptions<T extends string>({
  keys,
  labels,
  included,
  excluded,
  strict = false,
}: UseFilterOptionsProps<T>) {
  const [states, setStates] = useState(() =>
    createOptionStates(included, excluded),
  )
  const [isStrict, setIsStrict] = useState(strict)

  const reset = () => {
    setStates({})
    setIsStrict(false)
  }

  const options = keys.map((id) => ({
    id,
    label: labels[id],
    state: states[id] ?? ("none" as const),
    setState: (state: TriState) =>
      setStates((current) => ({ ...current, [id]: state })),
  }))

  const summary = getSelectionSummary(keys.map((id) => states[id]))

  return {
    states,
    options,
    summary,
    isStrict,
    setIsStrict,
    reset,
  }
}
