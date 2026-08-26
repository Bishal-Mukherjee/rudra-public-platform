import { useMutation } from "@tanstack/react-query"
import apiInstance from "../api-instance"

export interface UploadResourceResponse {
  message: string
  result: {
    filePath: string
  }
}

export const uploadResource = async (file: File) => {
  const formData = new FormData()
  formData.append("file", file)

  const response = await apiInstance.post<UploadResourceResponse>(
    "/resource",
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  )
  return response.data
}

export const useUploadResource = () =>
  useMutation({ mutationFn: uploadResource })
