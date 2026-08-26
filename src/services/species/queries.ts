import { useQuery } from "@tanstack/react-query"
import apiInstance from "../api-instance"

export const fetchSpecies = async () => {
  const response = await apiInstance({
    url: "/species",
    method: "GET",
  })
  return response
}

export const useSpecies = () =>
  useQuery({
    queryKey: ["species"],
    queryFn: fetchSpecies,
  })
