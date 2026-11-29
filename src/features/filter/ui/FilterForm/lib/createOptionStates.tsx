import { TriState } from "@/shared/ui/TristateCheckbox"

export function createOptionStates<T extends string>(
  included: readonly T[] = [],
  excluded: readonly T[] = [],
): Partial<Record<T, TriState>> {
  const states: Partial<Record<T, TriState>> = {}

  for (const id of included) states[id] = "include"
  for (const id of excluded) states[id] = "exclude"

  return states
}
