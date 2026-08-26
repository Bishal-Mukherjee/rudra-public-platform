import { useMutation } from "@tanstack/react-query"
import apiInstance from "../api-instance"
import type { SightingRequestBody } from "@/lib/sighting-form"

export interface SubmitSightingFormResponse {
  message: string
  result: unknown
}

export const submitSightingForm = async (body: SightingRequestBody) => {
  const response = await apiInstance.post<SubmitSightingFormResponse>(
    "/form",
    body
  )
  return response.data
}

export const useSubmitSightingForm = () =>
  useMutation({
    mutationFn: submitSightingForm,
  })
