import * as d3 from "d3"
import { useEffect, useRef, useState } from "react"
import * as topojson from "topojson-client"
import type { GeometryCollection, Topology } from "topojson-specification"

const WB_TOPOJSON_URL =
  "https://cdn.jsdelivr.net/gh/udit-001/india-maps-data@ef25ebc/topojson/states/west-bengal.json"

let cachedGeo: GeoJSON.FeatureCollection | null = null
let cachedGeoPromise: Promise<GeoJSON.FeatureCollection> | null = null

interface Tooltip {
  x: number
  y: number
  district: string
  value: number | null
}

function normalizeDistrictName(value: string) {
  return value
    .toLowerCase()
    .replace(/district/g, "")
    .replace(/[^a-z0-9]/g, "")
}

async function loadDistrictGeo() {
  if (cachedGeo) return cachedGeo
  if (!cachedGeoPromise) {
    cachedGeoPromise = fetch(WB_TOPOJSON_URL)
      .then((res) => res.json())
      .then((topology: Topology) => {
        const geo = topojson.feature(
          topology,
          topology.objects.districts as GeometryCollection
        ) as unknown as GeoJSON.FeatureCollection
        cachedGeo = geo
        return geo
      })
  }
  return cachedGeoPromise
}

export function DistrictMap({
  districts,
  accentColor = "#0297A6",
}: {
  districts: { label: string; value: number }[]
  accentColor?: string
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")
  const [tooltip, setTooltip] = useState<Tooltip | null>(null)

  const hasData = districts.some((d) => d.value > 0)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let cancelled = false
    let geoData: GeoJSON.FeatureCollection | null = null
    let frame = 0

    const draw = () => {
      if (cancelled || !geoData || !containerRef.current) return
      const node = containerRef.current
      if (node.clientWidth < 8 || node.clientHeight < 8) return
      drawMap(node, geoData, districts, accentColor, setTooltip)
    }

    const scheduleDraw = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(draw)
    }

    loadDistrictGeo()
      .then((geo) => {
        if (cancelled) return
        geoData = geo
        draw()
        setStatus("ready")
      })
      .catch(() => {
        if (!cancelled) setStatus("error")
      })

    const observer = new ResizeObserver(scheduleDraw)
    observer.observe(container)

    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [districts, accentColor])

  return (
    <div className="relative h-72 w-full min-w-0 overflow-hidden sm:h-105">
      {status === "loading" && (
        <div className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
          Loading map…
        </div>
      )}
      {status === "error" && (
        <div className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-muted-foreground">
          Map data couldn't be loaded. Check your connection and try again.
        </div>
      )}
      {status === "ready" && !hasData && (
        <div className="pointer-events-none absolute inset-x-0 top-3 z-10 flex justify-center">
          <span className="rounded-full border border-border bg-popover px-3 py-1 text-xs text-muted-foreground shadow-sm">
            No sightings recorded yet
          </span>
        </div>
      )}
      <div ref={containerRef} className="size-full overflow-hidden" />
      {tooltip && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-md border border-border bg-popover px-2.5 py-1.5 text-xs whitespace-nowrap text-popover-foreground shadow-md"
          style={{ left: tooltip.x, top: tooltip.y - 10 }}
        >
          <span className="font-semibold">{tooltip.district}</span>
          {": "}
          <span className="tabular-nums">
            {tooltip.value ? `${tooltip.value} sightings` : "0 sightings"}
          </span>
        </div>
      )}
    </div>
  )
}

function drawMap(
  container: HTMLDivElement,
  geo: GeoJSON.FeatureCollection,
  districts: { label: string; value: number }[],
  accentColor: string,
  setTooltip: (t: Tooltip | null) => void
) {
  container.innerHTML = ""

  const dataMap: Record<string, number> = {}
  districts.forEach((d) => {
    if (d.label !== "Others") dataMap[normalizeDistrictName(d.label)] = d.value
  })
  const maxValue = Math.max(...Object.values(dataMap), 1)

  const width = container.clientWidth || 640
  const height = container.clientHeight || 280
  const pad = 8

  const svg = d3
    .select(container)
    .append("svg")
    .attr("viewBox", `0 0 ${width} ${height}`)
    .attr("width", width)
    .attr("height", height)
    .attr("preserveAspectRatio", "xMidYMid meet")
    .style("display", "block")
    .style("max-width", "100%")
    .style("max-height", "100%")
    .style("overflow", "hidden")

  const projection = d3
    .geoMercator()
    .fitExtent(
      [
        [pad, pad],
        [width - pad, height - pad],
      ],
      geo
    )
  const path = d3.geoPath().projection(projection)
  const color = d3.interpolateRgb("#e7f2f3", accentColor)

  const g = svg.append("g")

  g.selectAll("path")
    .data(geo.features)
    .enter()
    .append("path")
    .attr("d", path)
    .attr("fill", (f) => {
      const districtName = String(
        (f.properties as Record<string, unknown> | null)?.district ?? ""
      )
      const value = dataMap[normalizeDistrictName(districtName)]
      return value ? color(value / maxValue) : "#F3F2F2"
    })
    .attr("stroke", "#ffffff")
    .attr("stroke-width", 1)
    .style("cursor", "default")
    .on("mouseenter", function () {
      d3.select(this).attr("stroke-width", 2)
    })
    .on("mouseleave", function () {
      d3.select(this).attr("stroke-width", 1)
      setTooltip(null)
    })
    .on("mousemove", function (event, f) {
      const districtName = String(
        (f.properties as Record<string, unknown> | null)?.district ?? ""
      )
      const value = dataMap[normalizeDistrictName(districtName)] ?? null
      const [x, y] = d3.pointer(event, container)
      setTooltip({ x, y, district: districtName, value })
    })
}
