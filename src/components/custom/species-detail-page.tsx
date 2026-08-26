import { Link, Navigate, useLocation, useParams } from "react-router-dom"

import { DistrictMap } from "@/components/custom/district-map"
import { SeasonalChart } from "@/components/custom/seasonal-chart"
import {
  CATEGORY_STYLES,
  FEATURED_SPECIES,
  STATUS_STYLES,
  getFeaturedSpecies,
  getSpeciesDetail,
} from "@/lib/habitat-data"
import { cn } from "@/lib/utils"

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "identification", label: "Identification" },
  { id: "distribution", label: "Distribution" },
  { id: "habitat", label: "Habitat" },
  { id: "conservation", label: "Conservation" },
] as const

export function SpeciesDetailPage() {
  const { key } = useParams<{ key: string }>()
  const { hash } = useLocation()
  const activeTab =
    TABS.find((tab) => tab.id === hash.replace("#", ""))?.id ?? "overview"

  const species = key ? getFeaturedSpecies(key) : undefined
  const detail = key ? getSpeciesDetail(key) : undefined

  if (!species || !detail) {
    return <Navigate to="/" replace />
  }

  const statusStyle = STATUS_STYLES[species.status]
  const categoryStyle = CATEGORY_STYLES[species.category]
  const relatedSpecies = FEATURED_SPECIES.filter(
    (sp) => sp.key !== species.key
  ).slice(0, 3)

  return (
    <div className="bg-background text-foreground">
      {/* SUB-NAV */}
      <div className="sticky top-14 z-30 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl gap-6 overflow-x-auto px-6 sm:px-8">
          {TABS.map((tab) => {
            const isActive = tab.id === activeTab
            return (
              <Link
                key={tab.id}
                to={`#${tab.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "border-b-2 py-3.5 text-sm font-semibold whitespace-nowrap",
                  isActive
                    ? "border-[#0297A6] text-[#0297A6]"
                    : "border-transparent text-foreground/60 hover:border-[#0297A6] hover:text-[#0297A6]"
                )}
              >
                {tab.label}
              </Link>
            )
          })}
        </div>
      </div>

      {/* OVERVIEW */}
      <section
        id="overview"
        className="mx-auto max-w-5xl scroll-mt-28 px-6 pt-10 sm:px-8"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl border">
            <img
              src={species.image}
              alt={species.name}
              className="absolute inset-0 size-full p-2"
            />
            <div className="absolute inset-0 bg-linear-to-b from-transparent from-70% to-black/10" />
          </div>
          <div>
            <div className="mb-4 flex flex-wrap gap-2">
              <span
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}`}
              >
                {species.status}
              </span>
              <span
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${categoryStyle.bg} ${categoryStyle.text} ${categoryStyle.border}`}
              >
                {species.category}
              </span>
            </div>
            <h1 className="mb-1.5 font-display text-4xl font-medium">
              {species.name}
            </h1>
            <div className="mb-5 text-sm text-foreground/55 italic">
              {species.scientific}
            </div>
            <div className="flex flex-wrap gap-2">
              {species.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border px-3 py-1 text-xs text-foreground/65"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ATTRIBUTE STATS */}
      <section className="mx-auto max-w-5xl px-6 py-10 sm:px-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { value: detail.attributes.length, label: "Average length" },
            { value: detail.attributes.weight, label: "Weight" },
            { value: detail.attributes.lifespan, label: "Lifespan" },
            { value: detail.attributes.diet, label: "Diet" },
          ].map((st) => (
            <div key={st.label} className="rounded-xl bg-muted/60 p-5">
              <div className="mt-1 text-sm">{st.label}</div>
              <div className="font-display text-xl font-semibold tabular-nums">
                {st.value}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ECOLOGY */}
      <section className="mx-auto max-w-5xl scroll-mt-28 px-6 pb-14 sm:px-8">
        <div className="mb-2 text-xs font-bold tracking-wide text-[#0297A6] uppercase">
          Ecology
        </div>
        <h2 className="mb-4 font-display text-2xl font-medium">
          Habitat & ecology
        </h2>
        <p className="mb-6 text-base leading-relaxed text-foreground/85">
          {detail.overview}
        </p>
        <blockquote className="my-7 border-l-2 border-[#DD9103] py-1 pl-5 font-display text-lg leading-snug italic">
          {detail.quote}
        </blockquote>
        <div className="mb-2 text-sm font-semibold">{detail.presenceLabel}</div>
        <p className="text-base leading-relaxed text-foreground/85">
          {detail.presence}
        </p>
      </section>

      {/* IDENTIFICATION */}
      <section
        id="identification"
        className="mx-auto max-w-5xl scroll-mt-28 px-6 pb-14 sm:px-8"
      >
        <div className="mb-2 text-xs font-bold tracking-wide text-[#0297A6] uppercase">
          Field marks
        </div>
        <h2 className="mb-5 font-display text-2xl font-medium">
          Identification features
        </h2>
        <ul className="flex flex-col gap-3">
          {detail.idFeatures.map((f) => (
            <li key={f} className="flex items-start gap-3">
              <span className="mt-2 size-1.5 flex-none rounded-full bg-[#0297A6]" />
              <span className="text-base leading-relaxed text-foreground/85">
                {f}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* DISTRIBUTION */}
      <section
        id="distribution"
        className="mx-auto max-w-5xl scroll-mt-28 px-6 pb-14 sm:px-8"
      >
        <div className="mb-2 text-xs font-bold tracking-wide text-[#0297A6] uppercase">
          Distribution
        </div>
        <h2 className="mb-1.5 font-display text-2xl font-medium">
          Where it's seen
        </h2>
        <p className="mb-5 text-xs text-foreground/55">
          District-level distribution, based on validated sightings. Locations
          are shown at district level to protect the species.
        </p>
        <p className="mb-6 max-w-3xl text-base leading-relaxed text-foreground/85">
          {detail.distribution}
        </p>

        <div className="mb-10 rounded-xl border border-border p-4">
          <DistrictMap key={species.key} districts={detail.districts} />
          <div className="mt-4 flex items-center justify-end gap-2 text-xs text-foreground/55">
            <span>Low</span>
            <div className="h-2 flex-1 rounded-full bg-linear-to-r from-[#e7f2f3] to-[#0297A6]" />
            <span>High</span>
          </div>
        </div>

        {detail.districts.length > 0 ? (
          <>
            <div className="flex h-52 items-end gap-3.5 border-b border-border">
              {detail.districts.map((d) => {
                const maxValue = Math.max(
                  ...detail.districts.map((x) => x.value)
                )
                return (
                  <div
                    key={d.label}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                  >
                    <div className="text-xs font-semibold text-foreground/70 tabular-nums">
                      {d.value}
                    </div>
                    <div
                      className="w-full max-w-11 rounded-t-md"
                      style={{
                        height: maxValue
                          ? `${Math.round((d.value / maxValue) * 140)}px`
                          : 0,
                        backgroundColor:
                          d.label === "Others"
                            ? "rgba(2,151,166,0.35)"
                            : "rgba(2,151,166,0.75)",
                      }}
                    />
                  </div>
                )
              })}
            </div>
            <div className="flex gap-3.5 pt-2">
              {detail.districts.map((d) => (
                <div
                  key={d.label}
                  className="flex-1 text-center text-[11px] text-foreground/60"
                >
                  {d.label}
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="flex h-32 items-center justify-center rounded-xl border border-dashed border-border text-sm text-foreground/55">
            No district-level sightings yet.
          </div>
        )}
      </section>

      {/* SEASONALITY */}
      <section className="mx-auto max-w-5xl scroll-mt-28 px-6 pb-14 sm:px-8">
        <div className="mb-2 text-xs font-bold tracking-wide text-[#0297A6] uppercase">
          Seasonality
        </div>
        <h2 className="mb-1.5 font-display text-2xl font-medium">
          When it's seen
        </h2>
        <p className="mb-6 text-xs text-foreground/55">
          Sightings by month, showing seasonal concentration.
        </p>
        <div className="rounded-xl border border-border p-6">
          <SeasonalChart monthVals={detail.monthVals} />
        </div>
      </section>

      {/* HABITAT */}
      <section
        id="habitat"
        className="mx-auto max-w-5xl scroll-mt-28 px-6 pb-16 sm:px-8"
      >
        <div className="mb-2 text-xs font-bold tracking-wide text-[#0297A6] uppercase">
          Habitat
        </div>
        <h2 className="mb-5 font-display text-2xl font-medium">
          Supportive habitats
        </h2>
        <ul className="flex flex-col gap-3">
          {detail.supportiveHabitats.map((h) => (
            <li key={h} className="flex items-start gap-3">
              <span className="mt-2 size-1.5 flex-none rounded-full bg-[#0297A6]" />
              <span className="text-base leading-relaxed text-foreground/85">
                {h}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* CONSERVATION */}
      <section
        id="conservation"
        className="mx-auto max-w-5xl scroll-mt-28 px-6 pb-16 sm:px-8"
      >
        <div className="mb-2 text-xs font-bold tracking-wide text-[#0297A6] uppercase">
          Action
        </div>
        <h2 className="mb-5 font-display text-2xl font-medium">
          Conservation efforts
        </h2>
        <div className="flex flex-col gap-3">
          {detail.conservationEfforts.map((c) => (
            <div
              key={c}
              className="flex items-start gap-3 rounded-lg bg-muted/60 p-4"
            >
              <span className="mt-2 size-1.5 flex-none rounded-full bg-[#0297A6]" />
              <span className="text-sm leading-relaxed">{c}</span>
            </div>
          ))}
        </div>
      </section>

      {/* RELATED */}
      <section className="scroll-mt-28 bg-muted/40 py-14">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <h2 className="mb-6 font-display text-2xl font-medium">
            Related species
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {relatedSpecies.map((sp) => (
              <Link
                key={sp.key}
                to={`/species/${sp.key}`}
                className="overflow-hidden rounded-xl border border-border bg-card transition-transform hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="relative aspect-4/3 overflow-hidden">
                  <img
                    src={sp.image}
                    alt={sp.name}
                    className="absolute inset-0 size-full p-2"
                    loading="lazy"
                  />
                </div>
                <div className="px-3.5 py-3">
                  <div className="font-display text-sm font-semibold">
                    {sp.name}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
