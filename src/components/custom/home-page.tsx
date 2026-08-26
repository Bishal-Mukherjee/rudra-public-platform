import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

import riverAtDusk from "@/assets/river_at_dusk.jpg"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  ABOUT_THE_RECORD,
  CATEGORY_STYLES,
  FEATURED_SPECIES,
  HABITATS,
  LIVE_TOTALS,
  NETWORK_STATS,
  STATUS_STYLES,
  speciesInHabitat,
  type Habitat,
} from "@/lib/habitat-data"

export function HomePage() {
  const navigate = useNavigate()
  const [habitatFilter, setHabitatFilter] = useState<Habitat | null>(null)

  const visibleSpecies = habitatFilter
    ? speciesInHabitat(habitatFilter)
    : FEATURED_SPECIES

  function filterByHabitat(habitat: Habitat) {
    setHabitatFilter((current) =>
      current?.slug === habitat.slug ? null : habitat
    )
    document
      .getElementById("featured-species")
      ?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <div className="bg-background text-foreground">
      {/* HERO */}
      <section className="relative -mt-14 flex flex-col overflow-hidden bg-neutral-900">
        <div className="absolute inset-0">
          <img
            src={riverAtDusk}
            alt="River at dusk in West Bengal"
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/20 to-black/60" />
        </div>
        <div className="relative z-10 mx-auto flex min-h-104 w-full max-w-5xl flex-1 flex-col items-center justify-center gap-5 px-6 pt-20 pb-10 text-center sm:min-h-136 sm:px-8">
          <p className="text-xs font-bold tracking-[0.2em] text-white/80 uppercase">
            River Users Dolphin Reporting App
          </p>
          <h1 className="max-w-2xl font-display text-4xl leading-tight font-medium text-white sm:text-5xl">
            A public record of who still lives in these waters.
          </h1>
          <p className="max-w-2xl text-base text-white/85 sm:text-lg">
            RUDRA helps fishers, boatmen, and local volunteers report river
            dolphin and other aquatic wildlife sightings across West Bengal —
            and turns those reports into a field guide for rivers, estuaries,
            and mangroves.
          </p>
          <div className="mt-1 flex flex-wrap items-center justify-center gap-3">
            <Link
              to={{ pathname: "/", hash: "#featured-species" }}
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-[#0297A6] text-white hover:bg-[#0297A6]/85"
              )}
            >
              Explore species
            </Link>
          </div>
        </div>
        <div className="relative z-10 border-t border-white/10 bg-black/50 backdrop-blur">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-6 py-5 sm:grid-cols-4 sm:px-6">
            {LIVE_TOTALS.map((t) => (
              <div key={t.label} className="text-center">
                <div className="font-display text-2xl font-semibold text-white tabular-nums">
                  {t.value}
                </div>
                <div className="mt-1 text-xs text-white/70">{t.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIES & HABITATS */}
      <section id="habitats" className="scroll-mt-20 py-16">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <div className="mb-2 text-xs font-bold tracking-wide text-[#0297A6] uppercase">
            Species and habitats
          </div>
          <h2 className="mb-4 font-display text-2xl font-medium">
            What's on these waters
          </h2>
          <div className="mb-12 max-w-3xl space-y-4 text-sm leading-relaxed text-foreground/80">
            <p>
              This guide covers five river animals still found in West Bengal:
              the Ganges River Dolphin, Irrawaddy Dolphin, Smooth-coated Otter,
              Gharial, and Marsh Crocodile. They live across three kinds of
              water — the freshwater Ganga–Bhagirathi–Hooghly, the brackish
              Hooghly estuary, and the mangrove creeks of the Sundarbans.
            </p>
            <p>
              Each is an indicator of a working river. Dolphins need deep,
              fish-rich channels; otters need wetlands with cover and prey;
              gharials need sandbars to bask and nest; muggers use slower water
              and muddy banks. Open a species page for identification,
              distribution, and conservation.
            </p>
          </div>

          <div className="mb-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            Habitats
          </div>
          <div className="mb-14 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {HABITATS.map((h) => {
              const selected = habitatFilter?.slug === h.slug
              return (
                <button
                  key={h.slug}
                  id={h.slug}
                  type="button"
                  onClick={() => filterByHabitat(h)}
                  className="group relative aspect-3/4 overflow-hidden rounded-xl text-left transition-transform hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <img
                    src={h.image}
                    alt={h.name}
                    className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-linear-to-b from-transparent from-40% to-black/70" />
                  <div className="absolute right-4 bottom-4 left-4">
                    <div className="font-display text-lg font-semibold text-white">
                      {h.name}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-white/80">
                      {h.summary}
                    </p>
                    <div className="mt-2 text-xs font-medium text-white/70">
                      {h.count} species
                      {selected ? " · showing" : ""}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          <div
            id="featured-species"
            className="mb-3 scroll-mt-20 text-xs font-semibold tracking-wide text-muted-foreground uppercase"
          >
            Species
          </div>
          {habitatFilter && (
            <div className="mb-5 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-muted-foreground">Showing species in</span>
              <span className="rounded-full bg-[#0297A6]/10 px-3 py-1 font-semibold text-[#0297A6]">
                {habitatFilter.name}
              </span>
              <button
                type="button"
                onClick={() => setHabitatFilter(null)}
                className="text-muted-foreground underline underline-offset-2 hover:text-foreground"
              >
                Show all
              </button>
            </div>
          )}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleSpecies.map((sp) => {
              const statusStyle = STATUS_STYLES[sp.status]
              const categoryStyle = CATEGORY_STYLES[sp.category]
              return (
                <Link
                  key={sp.key}
                  to={`/species/${sp.key}`}
                  className="overflow-hidden rounded-xl border border-border bg-card transition-transform hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <div className="relative aspect-4/3 bg-muted/40">
                    <img
                      src={sp.image}
                      alt={sp.name}
                      className="absolute inset-0 size-full object-contain p-3"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-col gap-2 p-4">
                    <div className="flex flex-wrap gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}`}
                      >
                        {sp.status}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${categoryStyle.bg} ${categoryStyle.text} ${categoryStyle.border}`}
                      >
                        {sp.category}
                      </span>
                    </div>
                    <div>
                      <div className="font-display font-semibold">
                        {sp.name}
                      </div>
                      <div className="text-xs text-foreground/55 italic">
                        {sp.scientific}
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {sp.blurb}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ABOUT THE RECORD */}
      <section className="bg-muted/40 py-16">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <div className="mb-2 text-xs font-bold tracking-wide text-[#0297A6] uppercase">
            About this record
          </div>
          <h2 className="mb-3 font-display text-2xl font-medium">
            How the public figures are made
          </h2>
          <p className="mb-8 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Sightings come from fishers, boatmen, and local volunteers who live
            on these rivers. Every figure on this site is reviewed before it
            counts, and never shown from a precise location — so the animals
            stay protected.
          </p>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {ABOUT_THE_RECORD.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-border bg-card p-5"
              >
                <div className="mb-1.5 text-sm font-semibold">{item.title}</div>
                <div className="text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-8">
            {NETWORK_STATS.map((n) => (
              <div
                key={n.label}
                className="flex min-w-24 flex-1 flex-col items-center text-center"
              >
                <div className="font-display text-2xl font-semibold">
                  {n.value}
                </div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {n.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-neutral-900 py-12">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 px-6 text-center sm:px-8">
          <h2 className="font-display text-2xl font-medium text-white">
            Seen something worth recording?
          </h2>
          <p className="max-w-lg text-sm text-white/75">
            Help build the public record. Every validated sighting adds to what
            we know about who's still out there.
          </p>
          <Button
            size="lg"
            className="w-fit bg-[#0297A6] text-white hover:bg-[#0297A6]/85"
            onClick={() => navigate("/report")}
          >
            Submit a sighting
          </Button>
        </div>
      </section>
    </div>
  )
}
