import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowLeft } from "lucide-react"
import { FormProvider, useForm, useWatch } from "react-hook-form"
import { toast } from "sonner"

import { QuestionField } from "@/components/custom/question-field"
import { Stepper } from "@/components/custom/stepper"
import { Button } from "@/components/ui/button"
import {
  FORM_STEPS,
  buildDefaultValues,
  buildFormSchema,
  buildSightingRequestBody,
  getStepTopics,
  type AgeGroupOption,
  type Question,
  type SightingFormValues,
} from "@/lib/sighting-form"
import { FormQuestionsProvider } from "@/lib/form-questions"
import { useCreateForm } from "@/hooks/useCreateForm"
import { useBlocks } from "@/services/region/queries"
import { useSubmitSightingForm } from "@/services/form/mutations"

export function SightingForm() {
  const { questions, speciesAgeGroups, isLoading } = useCreateForm()

  if (isLoading || questions.length === 0) {
    return (
      <div className="mx-auto flex w-full flex-col">
        <div className="rounded-t-2xl border-b border-border bg-background px-4 py-6 sm:px-8 sm:py-8 lg:px-16">
          <Stepper
            steps={FORM_STEPS.map(({ label }) => ({ label }))}
            currentStep={0}
          />
        </div>
        <p className="px-4 py-6 text-sm text-muted-foreground sm:px-8 lg:px-16">
          Loading..
        </p>
      </div>
    )
  }

  return (
    <SightingFormBody questions={questions} speciesAgeGroups={speciesAgeGroups} />
  )
}

function SightingFormBody({
  questions,
  speciesAgeGroups,
}: {
  questions: Question[]
  speciesAgeGroups: Record<"duo" | "trio", AgeGroupOption[]>
}) {
  const [currentStep, setCurrentStep] = React.useState(0)

  const schema = React.useMemo(() => buildFormSchema(questions), [questions])

  const form = useForm<SightingFormValues>({
    resolver: zodResolver(schema),
    defaultValues: buildDefaultValues(questions),
    mode: "onTouched",
  })

  const district = useWatch({
    control: form.control,
    name: "district",
    defaultValue: "",
  })

  const { data: blocksData } = useBlocks(district as string)

  const submitSightingForm = useSubmitSightingForm()

  const isDirty = form.formState.isDirty

  React.useEffect(() => {
    if (!isDirty) return

    function handleBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault()
      // Required by some browsers to show the confirmation dialog
      event.returnValue = ""
    }

    window.addEventListener("beforeunload", handleBeforeUnload)
    return () => window.removeEventListener("beforeunload", handleBeforeUnload)
  }, [isDirty])

  const step = FORM_STEPS[currentStep]
  const isLastStep = currentStep === FORM_STEPS.length - 1

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  async function handleNext() {
    const valid = await form.trigger(getStepTopics(step))
    if (valid) {
      setCurrentStep((prev) => prev + 1)
      scrollToTop()
    }
  }

  function handleBack() {
    setCurrentStep((prev) => Math.max(prev - 1, 0))
    scrollToTop()
  }

  function onSubmit(values: SightingFormValues) {
    const requestBody = buildSightingRequestBody(values)

    submitSightingForm.mutate(requestBody, {
      onSuccess: () => {
        toast.success("Sighting report submitted successfully.")
        form.reset(buildDefaultValues(questions))
        setCurrentStep(0)
        scrollToTop()
      },
      onError: () => {
        toast.error("Failed to submit the sighting report. Please try again.")
      },
    })
  }

  return (
    <div className="mx-auto flex w-full flex-col">
      <div className="rounded-t-2xl border-b border-border bg-background px-4 py-6 sm:px-8 sm:py-8 lg:px-16">
        <Stepper
          steps={FORM_STEPS.map(({ label }) => ({ label }))}
          currentStep={currentStep}
        />
      </div>

      <FormQuestionsProvider value={{ questions, speciesAgeGroups }}>
        <FormProvider {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-6 px-4 py-6 sm:gap-8 sm:px-8 sm:py-6 lg:px-16"
          >
            <header className="rounded-md border-l-4 border-[#28537D] bg-muted/80 px-6 py-4">
              <h1 className="text-xl font-bold text-foreground sm:text-xl">
                {step.label}
              </h1>
              <p className="mt-2 text-xs text-muted-foreground">
                {step.description}
              </p>
            </header>

            {step.sections.length > 0 ? (
              <div className="space-y-6">
                {step.sections.map((section) => (
                  <section
                    key={section.title}
                    //   className={
                    //     index === 0
                    //       ? "rounded-md border-l-4 border-[#28537D] bg-background px-6 py-4 shadow-none ring-1 ring-border"
                    //       : "rounded-md bg-[#E8E7E7]/25 px-6 py-5"
                    //   }
                  >
                    <h2 className="mb-4 text-xs font-semibold tracking-widest text-[#28537D] uppercase">
                      {section.title}
                    </h2>
                    <div className="flex flex-col gap-5">
                      {section.topics.map((topic) => {
                        const question = questions.find(
                          (candidate) => candidate.topic === topic
                        )
                        if (!question) return null
                        if (topic === "block")
                          return (
                            <QuestionField
                              key={topic}
                              question={{
                                ...question,
                                options: blocksData?.data?.result || [],
                              }}
                            />
                          )
                        return <QuestionField key={topic} question={question} />
                      })}
                    </div>
                  </section>
                ))}
              </div>
            ) : (
              <p className="rounded-lg border border-dashed border-border px-6 py-12 text-center text-sm text-muted-foreground">
                This step hasn't been built yet.
              </p>
            )}

            <footer className="flex items-center justify-between border-t border-border pt-6">
              {currentStep !== 0 && (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleBack}
                  className="h-10 cursor-pointer gap-2 rounded-none px-6 text-[#28537D]"
                >
                  <ArrowLeft className="size-4" />
                  Back
                </Button>
              )}

              {isLastStep ? (
                <Button
                  type="submit"
                  disabled={submitSightingForm.isPending}
                  className="ml-auto h-10 cursor-pointer rounded-none bg-[#28537D] px-6 text-white hover:bg-[#28537D]/90 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitSightingForm.isPending ? "Submitting..." : "Submit"}
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={handleNext}
                  className="ml-auto h-10 cursor-pointer rounded-none bg-[#28537D] px-6 text-white hover:bg-[#28537D]/90"
                >
                  Next
                </Button>
              )}
            </footer>
          </form>
        </FormProvider>
      </FormQuestionsProvider>
    </div>
  )
}
