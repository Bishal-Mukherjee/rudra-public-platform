import { Counter } from "@/components/custom/counter"
import {
  getAgeGroupImage,
  type AgeGroupOption,
  type Language,
  type QuestionOption,
} from "@/lib/sighting-form"
import { cn } from "@/lib/utils"

export type SpeciesAgeGroupValue = Record<string, Record<string, number>>

export interface SpeciesAgeGroupSelectProps {
  species: QuestionOption[]
  ageGroupOptions: Record<"duo" | "trio", AgeGroupOption[]>
  selectedSpeciesValues: string[]
  value: SpeciesAgeGroupValue
  onChange: (value: SpeciesAgeGroupValue) => void
  language?: Language
  errors?: Record<string, string>
}

export function SpeciesAgeGroupSelect({
  species,
  ageGroupOptions,
  selectedSpeciesValues,
  value,
  onChange,
  language = "en",
  errors = {},
}: SpeciesAgeGroupSelectProps) {
  const selectedSpecies = selectedSpeciesValues
    .map((speciesValue) =>
      species.find((option) => option.value === speciesValue)
    )
    .filter((option): option is QuestionOption => Boolean(option))

  if (selectedSpecies.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-border px-6 py-8 text-center text-sm text-muted-foreground">
        Select a species above to record population counts.
      </p>
    )
  }

  function handleCountChange(
    speciesValue: string,
    ageGroupValue: string,
    count: number
  ) {
    onChange({
      ...value,
      [speciesValue]: {
        ...value[speciesValue],
        [ageGroupValue]: count,
      },
    })
  }

  return (
    <div className="flex flex-col gap-4">
      {selectedSpecies.map((option) => {
        const ageGroups = ageGroupOptions[option.ageGroup ?? "duo"] ?? []
        const counts = value[option.value] ?? {}

        const error = errors[option.value]

        return (
          <div
            key={option.value}
            className={cn(
              "rounded-lg bg-background px-3 py-4 shadow-sm ring-1 ring-border sm:px-5",
              error ? "border-destructive" : "border-[#28537D]"
            )}
          >
            <p className="mb-3 text-sm font-semibold text-[#28537D]">
              {option.label[language]}
            </p>
            <div className="flex flex-col gap-3">
              {ageGroups.map((ageGroup) => {
                const image = getAgeGroupImage(option, ageGroup.value)
                return (
                  <div
                    key={ageGroup.value}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                      <span className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1.5 ring-1 ring-border sm:size-24 sm:p-2">
                        {image ? (
                          <img
                            src={image}
                            alt={ageGroup.label[language]}
                            className="size-full object-contain"
                          />
                        ) : null}
                      </span>
                      <span className="truncate text-sm font-medium text-foreground">
                        {ageGroup.label[language]}
                      </span>
                    </div>
                    <Counter
                      value={counts[ageGroup.value] ?? 0}
                      min={0}
                      onValueChange={(count) =>
                        handleCountChange(option.value, ageGroup.value, count)
                      }
                    />
                  </div>
                )
              })}
            </div>
            {error && <p className="mt-3 text-xs text-destructive">{error}</p>}
          </div>
        )
      })}
    </div>
  )
}
