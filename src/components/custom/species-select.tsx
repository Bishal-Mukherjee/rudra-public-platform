import { Check } from "lucide-react"

import type { Language, QuestionOption } from "@/lib/sighting-form"
import { cn } from "@/lib/utils"

export interface SpeciesSelectProps {
  options: QuestionOption[]
  value: string[]
  onChange: (value: string[]) => void
  language?: Language
  /** Options that clear all other selections when picked (e.g. "None"). */
  exclusiveValues?: string[]
}

export function SpeciesSelect({
  options,
  value,
  onChange,
  language = "en",
  exclusiveValues = [],
}: SpeciesSelectProps) {
  function toggle(speciesValue: string) {
    if (value.includes(speciesValue)) {
      onChange(value.filter((item) => item !== speciesValue))
      return
    }

    if (exclusiveValues.includes(speciesValue)) {
      onChange([speciesValue])
      return
    }

    onChange([
      ...value.filter((item) => !exclusiveValues.includes(item)),
      speciesValue,
    ])
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {options.map((option) => {
        const selected = value.includes(option.value)
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => toggle(option.value)}
            aria-pressed={selected}
            className={cn(
              "relative flex flex-col items-center gap-2 rounded-lg border px-3 py-4 text-center transition-colors sm:px-4 sm:py-5",
              selected
                ? "border-l-4 border-[#28537D] bg-background shadow-sm ring-1 ring-border"
                : "border-transparent bg-[#E8E7E7]/40 hover:bg-[#E8E7E7]/70"
            )}
          >
            {selected && (
              <span className="absolute top-2 right-2 flex size-5 items-center justify-center rounded-full bg-[#28537D] text-white">
                <Check className="size-3" strokeWidth={3} />
              </span>
            )}
            <span className="flex size-28 items-center justify-center overflow-hidden rounded-lg bg-white p-2.5 ring-1 ring-border sm:size-44 sm:p-4">
              {option.image ? (
                <img
                  src={option.image}
                  alt={option.label[language]}
                  className="size-full object-contain"
                />
              ) : (
                <span className="text-xs text-muted-foreground">
                  {option.label[language].slice(0, 1)}
                </span>
              )}
            </span>
            <span className="text-sm font-medium text-foreground">
              {option.label[language]}
            </span>
          </button>
        )
      })}
    </div>
  )
}
