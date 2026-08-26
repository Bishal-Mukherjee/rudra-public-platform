import { useEffect } from "react"
import { Controller, useFormContext, useWatch } from "react-hook-form"

import { DateTimePicker } from "@/components/custom/date-time-picker"
import { SearchSelect } from "@/components/custom/search-select"
import { SingleSelectField } from "@/components/custom/single-select-field"
import { SpeciesAgeGroupSelect } from "@/components/custom/species-age-group-select"
import type { SpeciesAgeGroupValue } from "@/components/custom/species-age-group-select"
import { SpeciesSelect } from "@/components/custom/species-select"
import { TextImageInput } from "@/components/custom/text-image-input"
import { Input } from "@/components/ui/input"
import { useFormQuestions } from "@/lib/form-questions"
import { useLanguage } from "@/lib/language"
import {
  EXCLUSIVE_MULTI_SELECT_OPTIONS,
  FIELD_DEPENDENCIES,
} from "@/lib/sighting-form"
import type {
  Language,
  Question,
  TextImageInputValue,
} from "@/lib/sighting-form"
import type { SightingFormValues } from "@/lib/sighting-form"

export interface QuestionFieldProps {
  question: Question
}

/**
 * Renders a single form field for a question, choosing the input component
 * based on the question's `type` from the API response. Skips rendering
 * entirely when the topic is gated behind another field's value.
 */
export function QuestionField({ question }: QuestionFieldProps) {
  const { control, setValue, clearErrors } =
    useFormContext<SightingFormValues>()
  const { language } = useLanguage()
  const label = question.label[language]

  const dependency = FIELD_DEPENDENCIES[question.topic]
  const dependencyValue = useWatch({
    control,
    name: dependency?.dependsOn ?? question.topic,
  })
  const isVisible = !dependency || dependency.isVisible(dependencyValue)

  useEffect(() => {
    if (isVisible) return
    clearErrors(question.topic)
    if (question.type === "MULTI-SELECT") {
      setValue(question.topic, [], {
        shouldDirty: false,
        shouldValidate: false,
      })
    }
  }, [clearErrors, isVisible, question.topic, question.type, setValue])

  if (!isVisible) {
    return null
  }

  return (
    <Controller
      control={control}
      name={question.topic}
      render={({ field, fieldState }) => (
        <div className="flex flex-col gap-2">
          <label
            htmlFor={question.topic}
            className="text-sm font-normal text-foreground"
          >
            Q. {label}
            {!question.isOptional && (
              <span className="ml-0.5 text-destructive">*</span>
            )}
          </label>

          {renderControl(question, field, fieldState.invalid, language)}

          {fieldState.error && (
            <p className="text-xs text-destructive">
              {fieldState.error.message}
            </p>
          )}
        </div>
      )}
    />
  )
}

function SpeciesAgeGroupField({
  value,
  onChange,
  language,
}: {
  value: SpeciesAgeGroupValue
  onChange: (value: SpeciesAgeGroupValue) => void
  language: Language
}) {
  const { control, formState } = useFormContext<SightingFormValues>()
  const { questions, speciesAgeGroups } = useFormQuestions()
  const selectedSpeciesValues =
    (useWatch({ control, name: "species" }) as string[] | undefined) ?? []
  const speciesQuestion = questions.find(
    (candidate) => candidate.topic === "species"
  )

  const speciesErrors = formState.errors.speciesAgeGroup as
    Record<string, { message?: string }> | undefined
  const errors: Record<string, string> = {}
  if (speciesErrors) {
    for (const [speciesValue, error] of Object.entries(speciesErrors)) {
      if (error?.message) errors[speciesValue] = error.message
    }
  }

  return (
    <SpeciesAgeGroupSelect
      species={speciesQuestion?.options ?? []}
      ageGroupOptions={speciesAgeGroups}
      selectedSpeciesValues={selectedSpeciesValues}
      value={value}
      onChange={onChange}
      language={language}
      errors={errors}
    />
  )
}

function renderControl(
  question: Question,
  field: {
    value: unknown
    onChange: (value: unknown) => void
    onBlur: () => void
  },
  invalid: boolean,
  language: Language
) {
  switch (question.type) {
    case "DATE-TIME":
      return (
        <DateTimePicker
          value={field.value as Date | undefined}
          onChange={field.onChange}
          invalid={invalid}
        />
      )

    case "DROPDOWN-SEARCH-SELECT":
      return (
        <SearchSelect
          id={question.topic}
          options={(question.options ?? []).map((option) => ({
            label: option.label[language],
            value: option.value,
          }))}
          value={(field.value as string) ?? ""}
          onChange={field.onChange}
          invalid={invalid}
        />
      )

    case "TEXT-INPUT":
      return (
        <Input
          id={question.topic}
          value={(field.value as string) ?? ""}
          onChange={field.onChange}
          onBlur={field.onBlur}
          aria-invalid={invalid || undefined}
          placeholder="Type here..."
          className="h-9 rounded-lg bg-[#E8E7E7]/40"
        />
      )

    case "SINGLE-SELECT":
      return (
        <SingleSelectField
          id={question.topic}
          options={question.options ?? []}
          value={(field.value as string) ?? ""}
          onChange={field.onChange}
          invalid={invalid}
          language={language}
        />
      )

    case "MULTI-SELECT":
      return (
        <SpeciesSelect
          options={question.options ?? []}
          value={(field.value as string[]) ?? []}
          onChange={field.onChange}
          language={language}
          exclusiveValues={EXCLUSIVE_MULTI_SELECT_OPTIONS[question.topic]}
        />
      )

    case "SPECIES-AGEGROUP-SELECT":
      return (
        <SpeciesAgeGroupField
          value={(field.value as SpeciesAgeGroupValue) ?? {}}
          onChange={field.onChange}
          language={language}
        />
      )

    case "TEXT-IMAGE-INPUT":
      return (
        <TextImageInput
          id={question.topic}
          value={field.value as TextImageInputValue}
          onChange={field.onChange}
          invalid={invalid}
        />
      )

    default:
      return (
        <p className="rounded-lg border border-dashed border-border px-3 py-2.5 text-sm text-muted-foreground">
          Field type “{question.type}” is not supported yet.
        </p>
      )
  }
}
