import { useQuery } from "@tanstack/react-query"
import apiInstance from "../api-instance"

export const fetchDistricts = async () => {
  const response = await apiInstance({
    url: "/region/districts",
    method: "GET",
  })
  return response
}

export const useDistricts = () =>
  useQuery({
    queryKey: ["districts"],
    queryFn: fetchDistricts,
  })

export const fetchBlocks = async (district: string) => {
  const response = await apiInstance({
    url: "/region/blocks?district=" + district,
    method: "GET",
  })
  return response
}

// re-fetch when district is changed
export const useBlocks = (district: string) =>
  useQuery({
    queryKey: ["blocks", district],
    queryFn: () => fetchBlocks(district),
    enabled: !!district,
  })
