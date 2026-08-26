import * as React from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

export interface StepperStep {
  label: string
  description?: string
}

export interface StepperProps extends React.ComponentProps<"nav"> {
  steps: StepperStep[]
  currentStep: number
  orientation?: "horizontal" | "vertical"
}

type StepStatus = "completed" | "active" | "upcoming"

function getStepStatus(index: number, currentStep: number): StepStatus {
  if (index < currentStep) return "completed"
  if (index === currentStep) return "active"
  return "upcoming"
}

function Stepper({
  steps,
  currentStep,
  orientation = "horizontal",
  className,
  ...props
}: StepperProps) {
  return (
    <nav
      data-slot="stepper"
      data-orientation={orientation}
      aria-label="Progress"
      className={cn(
        "flex w-full",
        orientation === "horizontal" ? "flex-row items-center" : "flex-col",
        className
      )}
      {...props}
    >
      {steps.map((step, index) => {
        const status = getStepStatus(index, currentStep)
        const isLast = index === steps.length - 1

        return (
          <React.Fragment key={step.label}>
            <div
              data-slot="stepper-item"
              data-status={status}
              className={cn(
                "flex items-center",
                orientation === "horizontal"
                  ? "shrink-0 gap-3 max-sm:shrink"
                  : "gap-3 pb-8 last:pb-0"
              )}
            >
              <span
                data-slot="stepper-indicator"
                aria-current={status === "active" ? "step" : undefined}
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition-colors sm:size-10 sm:text-base",
                  status === "completed" && "bg-[#22AD7A] text-white",
                  status === "active" && "bg-[#28537D] text-white",
                  status === "upcoming" && "bg-[#E8E7E7] text-[#28537D]/40"
                )}
              >
                {status === "completed" ? (
                  <Check className="size-4 sm:size-5" strokeWidth={3} />
                ) : (
                  index + 1
                )}
              </span>

              <div
                data-slot="stepper-text"
                className="hidden flex-col sm:flex"
              >
                <p
                  data-slot="stepper-eyebrow"
                  className={cn(
                    "text-[11px] font-semibold tracking-wide uppercase",
                    status === "upcoming" ? "text-[#28537D]/40" : "text-[#28537D]/60"
                  )}
                >
                  Step {index + 1}
                </p>
                <p
                  data-slot="stepper-label"
                  className={cn(
                    "text-sm leading-snug font-bold",
                    status === "upcoming" ? "text-[#28537D]/40" : "text-[#28537D]"
                  )}
                >
                  {step.label}
                </p>
                {step.description && (
                  <p
                    data-slot="stepper-description"
                    className="mt-0.5 text-xs font-light text-[#28537D]/60"
                  >
                    {step.description}
                  </p>
                )}
              </div>
            </div>

            {!isLast && (
              <span
                data-slot="stepper-separator"
                aria-hidden="true"
                className={cn(
                  "shrink-0 bg-[#E8E7E7] transition-colors",
                  orientation === "horizontal"
                    ? "mx-2 h-0.5 w-full min-w-4 flex-1 sm:mx-4 sm:min-w-8"
                    : "my-0 ml-5 w-0.5 flex-1"
                )}
              />
            )}
          </React.Fragment>
        )
      })}
    </nav>
  )
}

export { Stepper }
