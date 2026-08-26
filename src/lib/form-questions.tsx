import * as React from "react"

import type { AgeGroupOption, Question } from "@/lib/sighting-form"

export interface FormQuestionsContextValue {
  questions: Question[]
  speciesAgeGroups: Record<"duo" | "trio", AgeGroupOption[]>
}

const FormQuestionsContext =
  React.createContext<FormQuestionsContextValue | null>(null)

export function FormQuestionsProvider({
  value,
  children,
}: {
  value: FormQuestionsContextValue
  children: React.ReactNode
}) {
  return (
    <FormQuestionsContext.Provider value={value}>
      {children}
    </FormQuestionsContext.Provider>
  )
}

export function useFormQuestions(): FormQuestionsContextValue {
  const context = React.useContext(FormQuestionsContext)
  if (!context) {
    throw new Error(
      "useFormQuestions must be used within a FormQuestionsProvider"
    )
  }
  return context
}
