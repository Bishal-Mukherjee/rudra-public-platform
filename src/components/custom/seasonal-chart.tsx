import { useMemo, useState } from "react"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { MONTHS } from "@/lib/habitat-data"

export function SeasonalChart({
  monthVals,
  accentColor = "#0297A6",
  pointColor = "#DD9103",
}: {
  monthVals: Record<number, number[]>
  accentColor?: string
  pointColor?: string
}) {
  const years = useMemo(
    () =>
      Object.keys(monthVals)
        .map(Number)
        .sort((a, b) => a - b),
    [monthVals]
  )
  const [year, setYear] = useState(years[years.length - 1])
  const values = monthVals[year] ?? monthVals[years[0]]
  const hasData = values?.some((v) => v > 0) ?? false

  if (years.length === 0 || !values) {
    return (
      <div className="flex h-32 items-center justify-center text-sm text-foreground/55">
        No sightings recorded yet.
      </div>
    )
  }

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <Select value={String(year)} onValueChange={(v) => setYear(Number(v))}>
          <SelectTrigger size="sm" className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {years.map((y) => (
              <SelectItem key={y} value={String(y)}>
                {y}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {hasData ? (
        <SeasonalChartPlot
          monthVals={values}
          accentColor={accentColor}
          pointColor={pointColor}
        />
      ) : (
        <div className="flex h-32 items-center justify-center text-sm text-foreground/55">
          No sightings recorded for {year}.
        </div>
      )}
    </div>
  )
}

function SeasonalChartPlot({
  monthVals,
  accentColor,
  pointColor,
}: {
  monthVals: number[]
  accentColor: string
  pointColor: string
}) {
  const width = 760
  const height = 160
  const pad = 20
  const totalHeight = height + 24
  const maxValue = Math.max(...monthVals)

  const [hovered, setHovered] = useState<number | null>(null)

  const points = monthVals.map((v, i) => {
    const x = pad + (i / (monthVals.length - 1)) * (width - pad * 2)
    const y = height - pad - (v / maxValue) * (height - pad * 2)
    return [x, y]
  })

  const linePath = points
    .map(([x, y], i) => (i === 0 ? `M${x},${y}` : `L${x},${y}`))
    .join(" ")

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${width} ${totalHeight}`}
        width="100%"
        className="block overflow-visible"
      >
        <path d={linePath} fill="none" stroke={accentColor} strokeWidth={2.5} />
        {points.map(([x, y], i) => (
          <g key={MONTHS[i]}>
            <circle
              cx={x}
              cy={y}
              r={hovered === i ? 5 : 3.5}
              fill={pointColor}
              className="transition-[r]"
            />
            <circle
              cx={x}
              cy={y}
              r={12}
              fill="transparent"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className="cursor-default"
            />
            <text
              x={x}
              y={height + 18}
              fontSize={11}
              textAnchor="middle"
              fill="oklch(0.22 0.02 240 / 55%)"
              fontFamily="Inter, sans-serif"
            >
              {MONTHS[i]}
            </text>
          </g>
        ))}
      </svg>
      {hovered !== null && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-md border border-border bg-popover px-2.5 py-1.5 text-xs whitespace-nowrap text-popover-foreground shadow-md"
          style={{
            left: `${(points[hovered][0] / width) * 100}%`,
            top: `${(points[hovered][1] / totalHeight) * 100}%`,
            marginTop: "-8px",
          }}
        >
          <span className="font-semibold">{MONTHS[hovered]}</span>{" "}
          <span className="tabular-nums">{monthVals[hovered]} sightings</span>
        </div>
      )}
    </div>
  )
}
