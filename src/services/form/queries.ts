import { useQuery } from "@tanstack/react-query"
import apiInstance from "../api-instance"

export const fetchTodos = async () => {
  const response = await apiInstance({
    url: "/form",
    method: "GET",
  })
  return response
}

export const useQuestions = () =>
  useQuery({
    queryKey: ["questions"],
    queryFn: fetchTodos,
  })
