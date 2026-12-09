import type { TriState } from "@/shared/ui/TristateCheckbox"

export function getSelectionSummary(states: readonly (TriState | undefined)[]) {
  const included = states.filter((state) => state === "include").length
  const excluded = states.filter((state) => state === "exclude").length

  return (
    [
      included > 0 ? `выбрано: ${included}` : "",
      excluded > 0 ? `исключено: ${excluded}` : "",
    ]
      .filter(Boolean)
      .join(", ") || "Любые"
  )
}
