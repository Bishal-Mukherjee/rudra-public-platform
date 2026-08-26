import { useMemo } from "react"
import { useQuestions } from "@/services/form/queries"
import { useDistricts } from "@/services/region/queries"
import { useSpecies } from "@/services/species/queries"
import type {
  AgeGroupOption,
  LocalizedLabel,
  Question,
  QuestionOption,
} from "@/lib/sighting-form"

const EMPTY_AGE_GROUPS: Record<"duo" | "trio", AgeGroupOption[]> = {
  duo: [],
  trio: [],
}

export const useCreateForm = () => {
  const { data: questionsData, isLoading: isQuestionsLoading } = useQuestions()
  const { data: districtData, isLoading: isDistrictLoading } = useDistricts()
  const { data: speciesData, isLoading: isSpeciesLoading } = useSpecies()

  const questions = useMemo(() => {
    if (!questionsData || !districtData || !speciesData) return []

    const baseQuestions = questionsData?.data?.result?.questions || []
    const districts = districtData?.data?.result || []
    const species = speciesData?.data?.result || []

    return baseQuestions.map((q: Question) => {
      if (q.topic === "district") {
        return {
          ...q,
          options: formatOptions(districts),
        }
      }

      if (q.topic === "species") {
        return {
          ...q,
          options: formatOptions(species),
        }
      }

      return q
    })
  }, [questionsData, districtData, speciesData])

  const speciesAgeGroups: Record<"duo" | "trio", AgeGroupOption[]> =
    questionsData?.data?.result?.speciesAgeGroups ?? EMPTY_AGE_GROUPS

  return {
    questions: questions as Question[],
    speciesAgeGroups,
    isLoading: isQuestionsLoading || isDistrictLoading || isSpeciesLoading,
  }
}

function formatOptions(items: unknown): QuestionOption[] {
  if (!Array.isArray(items)) return []

  return items.map((item: unknown) => {
    if (typeof item === "string") {
      return {
        label: { en: item, bn: item },
        value: item,
      }
    }

    if (
      typeof item === "object" &&
      item !== null &&
      "label" in item &&
      "value" in item
    ) {
      const typedItem = item as Record<string, unknown>
      const label: LocalizedLabel = typeof typedItem.label === "string"
        ? { en: typedItem.label, bn: typedItem.label }
        : (typedItem.label as LocalizedLabel)
      return {
        label,
        value: String(typedItem.value),
        image: (typedItem.image as string) ?? null,
        ...typedItem,
      }
    }

    return {
      label: { en: String(item), bn: String(item) },
      value: String(item),
    }
  })
}
