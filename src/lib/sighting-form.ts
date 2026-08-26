import { z } from "zod"

export type Language = "en" | "bn"

export interface LocalizedLabel {
  en: string
  bn: string
}

export type QuestionType =
  | "DATE-TIME"
  | "DROPDOWN-SEARCH-SELECT"
  | "TEXT-INPUT"
  | "SINGLE-SELECT"
  | "MULTI-SELECT"
  | "SPECIES-AGEGROUP-SELECT"
  | "TEXT-IMAGE-INPUT"

export interface SpeciesCause {
  label: LocalizedLabel
  value: string
  image?: string
  consequences?: string[]
}

export interface QuestionOption {
  label: LocalizedLabel
  value: string
  image?: string | null
  adultMaleImage?: string | null
  adultFemaleImage?: string | null
  subAdultImage?: string | null
  ageGroup?: "duo" | "trio"
  lastUpdatedAt?: string
  causes?: SpeciesCause[]
}

export interface AgeGroupOption {
  label: LocalizedLabel
  value: string
}

export interface Question {
  topic: string
  label: LocalizedLabel
  type: QuestionType
  mode: string
  isOptional: boolean
  optionKey?: string
  options?: QuestionOption[]
}

export interface SightingQuestionsResponse {
  message: string
  result: {
    questions: Question[]
    speciesAgeGroups: Record<"duo" | "trio", AgeGroupOption[]>
  }
}

export function getAgeGroupImage(
  species: QuestionOption,
  ageGroupValue: string
): string | null {
  switch (ageGroupValue) {
    case "adult":
    case "adultMale":
      return species.adultMaleImage ?? species.image ?? null
    case "adultFemale":
      return species.adultFemaleImage ?? species.image ?? null
    case "subAdult":
      return species.subAdultImage ?? species.image ?? null
    default:
      return species.image ?? null
  }
}

export interface FormStep {
  id: string
  label: string
  description: string
  /** Sections group topics visually within a step */
  sections: {
    title: string
    topics: string[]
  }[]
}

export const FORM_STEPS: FormStep[] = [
  {
    id: "location-time",
    label: "Sighting Location",
    description:
      "Tell us when and where you spotted the animal so we can map local sightings accurately.",
    sections: [
      { title: "When Did You See It", topics: ["observedAt"] },
      {
        title: "Where Did You See It",
        topics: ["district", "block", "villageOrGhat", "landmark"],
      },
    ],
  },
  {
    id: "details",
    label: "Species Observed",
    description:
      "Tell us which species you saw and how many individuals were present.",
    sections: [
      { title: "Species Spotted", topics: ["species"] },
      { title: "Individuals Counted", topics: ["speciesAgeGroup"] },
    ],
  },
  {
    id: "environment-upload",
    label: "Habitat & Attachments",
    description:
      "Describe the surrounding conditions and attach any photos or notes from the sighting.",
    sections: [
      {
        title: "Weather Conditions",
        topics: ["weatherCondition", "hasWindyOrStormyWeather"],
      },
      {
        title: "River & Water Conditions",
        topics: ["channelType", "waterBody", "waterBodyCondition"],
      },
      {
        title: "Threats & Human Activity",
        topics: ["threats", "fishingGears"],
      },
      { title: "Photos & Notes", topics: ["relevantAttachments"] },
    ],
  },
]

export function getStepTopics(step: FormStep): string[] {
  return step.sections.flatMap((section) => section.topics)
}

export interface FieldDependency {
  dependsOn: string
  isVisible: (dependencyValue: unknown) => boolean
}

/**
 * Multi-select options that cannot be combined with any other option in the
 * same field. Picking one clears the rest; picking a regular option clears it.
 */
export const EXCLUSIVE_MULTI_SELECT_OPTIONS: Record<string, string[]> = {
  threats: ["NONE"],
}

export const FIELD_DEPENDENCIES: Record<string, FieldDependency> = {
  fishingGears: {
    dependsOn: "threats",
    isVisible: (value) =>
      Array.isArray(value) && value.includes("FISHING_ACTIVITY"),
  },
}

export interface UploadedFile {
  id: string
  file: File
  status: "uploading" | "success" | "error"
  filePath?: string
  errorMessage?: string
}

export interface TextImageInputValue {
  text: string
  files: UploadedFile[]
}

function schemaForQuestion(question: Question): z.ZodType {
  const requiredMessage = "This field is required"

  // Fields hidden behind another field's value can't be validated as required
  // up front, since the user may never be shown them.
  const isOptional = question.isOptional || question.topic in FIELD_DEPENDENCIES

  let schema: z.ZodType
  switch (question.type) {
    case "DATE-TIME":
      schema = z.date({ message: requiredMessage })
      break
    case "TEXT-INPUT":
      schema = z.string().trim().min(1, requiredMessage)
      break
    case "TEXT-IMAGE-INPUT":
      schema = z.object({
        text: z.string(),
        files: z
          .array(z.custom<UploadedFile>())
          .max(3, "You can upload up to 3 files")
          .refine(
            (files) => files.every((file) => file.status !== "uploading"),
            { message: "Please wait for uploads to finish" }
          )
          .refine(
            (files) => files.every((file) => file.status !== "error"),
            { message: "Remove failed uploads before continuing" }
          ),
      })
      break
    case "DROPDOWN-SEARCH-SELECT":
    case "SINGLE-SELECT":
      schema = z.string().min(1, requiredMessage)
      break
    case "MULTI-SELECT":
      schema = isOptional
        ? z.array(z.string())
        : z.array(z.string()).min(1, "Select at least one option")
      break
    case "SPECIES-AGEGROUP-SELECT":
      schema = z.record(z.string(), z.record(z.string(), z.number()))
        .refine(() => true, { message: requiredMessage })
      break
    default:
      schema = z.unknown()
  }

  return isOptional ? schema.optional() : schema
}

export function buildFormSchema(questions: Question[]) {
  const shape: Record<string, z.ZodType> = {}
  for (const question of questions) {
    shape[question.topic] = schemaForQuestion(question)
  }

  return z.object(shape).superRefine((values, ctx) => {
    for (const [topic, dependency] of Object.entries(FIELD_DEPENDENCIES)) {
      const question = questions.find((candidate) => candidate.topic === topic)
      if (!question) continue
      if (!dependency.isVisible(values[dependency.dependsOn])) continue

      if (question.type === "MULTI-SELECT") {
        const selected = values[topic]
        if (!Array.isArray(selected) || selected.length === 0) {
          ctx.addIssue({
            code: "custom",
            path: [topic],
            message: "Select at least one option",
          })
        }
      }
    }

    const selectedSpecies = values.species
    const counts = values.speciesAgeGroup

    if (
      !Array.isArray(selectedSpecies) ||
      typeof counts !== "object" ||
      counts === null
    ) {
      return
    }

    for (const speciesValue of selectedSpecies) {
      const ageGroupCounts = (counts as Record<string, Record<string, number>>)[
        speciesValue
      ]
      const hasCount = ageGroupCounts
        ? Object.values(ageGroupCounts).some((count) => count > 0)
        : false

      if (!hasCount) {
        ctx.addIssue({
          code: "custom",
          path: ["speciesAgeGroup", speciesValue],
          message:
            "Please count individuals in at least one age group for this species",
        })
      }
    }
  })
}

export type SightingFormValues = Record<string, unknown>

export interface SightingRequestBody {
  observedAt: string
  species: {
    type: string
    ageGroup: Record<string, number>
  }[]
  waterBodyCondition: string
  weatherCondition: string
  hasWindyOrStormyWeather: string
  channelType: string
  waterBody: string
  threats: string[]
  district: string
  block: string
  villageOrGhat: string
  landmark: string
  fishingGears: string[]
  images: string[]
  notes: string
}

export function buildSightingRequestBody(
  values: SightingFormValues
): SightingRequestBody {
  const observedAt = values.observedAt
  const selectedSpecies = (values.species as string[] | undefined) ?? []
  const ageGroupCounts =
    (values.speciesAgeGroup as Record<string, Record<string, number>>) ?? {}
  const attachments = values.relevantAttachments as
    | TextImageInputValue
    | undefined

  return {
    observedAt: observedAt instanceof Date ? observedAt.toISOString() : "",
    species: selectedSpecies.map((type) => ({
      type,
      ageGroup: ageGroupCounts[type] ?? {},
    })),
    waterBodyCondition: (values.waterBodyCondition as string) ?? "",
    weatherCondition: (values.weatherCondition as string) ?? "",
    hasWindyOrStormyWeather: (values.hasWindyOrStormyWeather as string) ?? "",
    channelType: (values.channelType as string) ?? "",
    waterBody: (values.waterBody as string) ?? "",
    threats: (values.threats as string[]) ?? [],
    district: (values.district as string) ?? "",
    block: (values.block as string) ?? "",
    villageOrGhat: (values.villageOrGhat as string) ?? "",
    landmark: (values.landmark as string) ?? "",
    fishingGears: (values.fishingGears as string[]) ?? [],
    images: (attachments?.files ?? [])
      .filter((file) => file.status === "success" && file.filePath)
      .map((file) => file.filePath as string),
    notes: attachments?.text ?? "",
  }
}

export function buildDefaultValues(questions: Question[]): SightingFormValues {
  const defaults: SightingFormValues = {}
  for (const question of questions) {
    switch (question.type) {
      case "DATE-TIME":
        defaults[question.topic] = undefined
        break
      case "MULTI-SELECT":
        defaults[question.topic] = []
        break
      case "SPECIES-AGEGROUP-SELECT":
        defaults[question.topic] = {}
        break
      case "TEXT-IMAGE-INPUT":
        defaults[question.topic] = {
          text: "",
          files: [],
        } satisfies TextImageInputValue
        break
      default:
        defaults[question.topic] = ""
    }
  }
  return defaults
}
