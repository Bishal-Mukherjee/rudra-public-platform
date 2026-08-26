import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { Check } from "lucide-react"

import type { Language, QuestionOption } from "@/lib/sighting-form"
import { cn } from "@/lib/utils"

export interface SingleSelectFieldProps {
  id?: string
  options: QuestionOption[]
  value: string
  onChange: (value: string) => void
  invalid?: boolean
  language?: Language
}

export function SingleSelectField({
  id,
  options,
  value,
  onChange,
  invalid,
  language = "en",
}: SingleSelectFieldProps) {
  const hasImages = options.some((option) => option.image)

  return (
    <RadioGroupPrimitive
      id={id}
      value={value || null}
      onValueChange={(next) => onChange(next as string)}
      aria-invalid={invalid || undefined}
      className={cn(
        hasImages ? "grid grid-cols-2 gap-3 sm:grid-cols-3" : "flex flex-wrap gap-2"
      )}
    >
      {options.map((option) => (
        <RadioPrimitive.Root
          key={option.value}
          value={option.value}
          className={cn(
            "relative flex cursor-pointer items-center justify-center gap-2 rounded-lg border text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
            hasImages
              ? "flex-col border-transparent bg-[#E8E7E7]/40 px-3 py-4 text-center hover:bg-[#E8E7E7]/70 sm:px-4 sm:py-5 data-checked:border-l-4 data-checked:border-[#28537D] data-checked:bg-background data-checked:shadow-sm data-checked:ring-1 data-checked:ring-border"
              : "border-input bg-transparent px-4 py-2 text-muted-foreground hover:bg-accent data-checked:border-[#28537D] data-checked:bg-[#28537D]/10 data-checked:text-[#28537D]"
          )}
        >
          {hasImages && (
            <RadioPrimitive.Indicator className="absolute top-2 right-2 flex size-5 items-center justify-center rounded-full bg-[#28537D] text-white">
              <Check className="size-3" strokeWidth={3} />
            </RadioPrimitive.Indicator>
          )}
          {hasImages && option.image && (
            <span className="flex size-28 items-center justify-center overflow-hidden rounded-lg bg-white p-2.5 ring-1 ring-border sm:size-44 sm:p-4">
              <img
                src={option.image}
                alt={option.label[language]}
                className="size-full object-contain"
              />
            </span>
          )}
          <span className={hasImages ? "text-sm font-medium text-foreground" : undefined}>
            {option.label[language]}
          </span>
        </RadioPrimitive.Root>
      ))}
    </RadioGroupPrimitive>
  )
}
