/**
 * Data source for the district map and seasonal chart.
 *
 * To add or update a species' sightings data, drop/replace a JSON file in
 * `src/data/sightings/district-wise/<species-key>.json` and
 * `src/data/sightings/month/<species-key>.json` - the `<species-key>` must
 * match the `key` used in `FEATURED_SPECIES` (see `habitat-data.ts`). No
 * code changes are required; files are picked up automatically.
 */

export interface DistrictSighting {
  label: string
  value: number
}

/** Sightings per month, keyed by year, e.g. `{ 2025: [jan, feb, ...] }`. */
export type MonthlySightings = Record<number, number[]>

interface RawDistrictEntry {
  label: string
  value: string
}

interface RawMonthEntry {
  year: number
  month_num: number
  value: string
}

// Known mismatches between the raw district labels and the official
// district names used by the map's geo data.
const DISTRICT_LABEL_ALIASES: Record<string, string> = {
  MALDAH: "Malda",
  WEST_MEDINIPUR: "Paschim Medinipur",
  EAST_MEDINIPUR: "Purba Medinipur",
  SOUTH_24_PARAGANAS: "South 24 Parganas",
  NORTH_24_PARAGANAS: "North 24 Parganas",
}

function formatDistrictLabel(raw: string): string {
  if (raw === "Others") return raw
  if (DISTRICT_LABEL_ALIASES[raw]) return DISTRICT_LABEL_ALIASES[raw]
  return raw
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
}

function speciesKeyFromPath(path: string): string {
  return path
    .split("/")
    .pop()!
    .replace(/\.json$/, "")
}

const districtModules = import.meta.glob<RawDistrictEntry[]>(
  "../data/sightings/district-wise/*.json",
  { eager: true, import: "default" }
)

const monthModules = import.meta.glob<RawMonthEntry[]>(
  "../data/sightings/month/*.json",
  { eager: true, import: "default" }
)

const DISTRICT_DATA: Record<string, DistrictSighting[]> = Object.fromEntries(
  Object.entries(districtModules).map(([path, raw]) => [
    speciesKeyFromPath(path),
    raw
      .map((entry) => ({
        label: formatDistrictLabel(entry.label),
        value: Number(entry.value) || 0,
      }))
      .sort((a, b) => {
        if (a.label === "Others") return 1
        if (b.label === "Others") return -1
        return b.value - a.value
      }),
  ])
)

const MONTH_DATA: Record<string, MonthlySightings> = Object.fromEntries(
  Object.entries(monthModules).map(([path, raw]) => {
    const byYear: MonthlySightings = {}
    for (const entry of raw) {
      byYear[entry.year] ??= new Array(12).fill(0)
      byYear[entry.year][entry.month_num - 1] = Number(entry.value) || 0
    }
    return [speciesKeyFromPath(path), byYear]
  })
)

/** District-wise sightings for a species. Empty array if none recorded. */
export function getDistrictSightings(speciesKey: string): DistrictSighting[] {
  return DISTRICT_DATA[speciesKey] ?? []
}

/** Monthly sightings by year for a species. Empty object if none recorded. */
export function getMonthlySightings(speciesKey: string): MonthlySightings {
  return MONTH_DATA[speciesKey] ?? {}
}

/** Whether any sightings have been recorded for a species at all. */
export function hasAnySightings(speciesKey: string): boolean {
  const districts = getDistrictSightings(speciesKey)
  const months = getMonthlySightings(speciesKey)
  return (
    districts.some((d) => d.value > 0) ||
    Object.values(months).some((vals) => vals.some((v) => v > 0))
  )
}
