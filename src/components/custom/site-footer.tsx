import { Link } from "react-router-dom"

import { HABITATS } from "@/lib/habitat-data"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-6 py-12 sm:grid-cols-3 sm:px-8">
        <div>
          <Link to="/" className="mb-3 flex items-center gap-2.5">
            <img
              src="/app-logo.png"
              alt=""
              className="size-10 shrink-0 rounded-full"
            />
            <div>
              <div className="font-display text-sm font-semibold tracking-tight">
                RUDRA
              </div>
              <div className="text-xs text-muted-foreground">
                River Users Dolphin Reporting App
              </div>
            </div>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            A public field guide and reporting tool for river dolphins and
            other aquatic wildlife of West Bengal, built from validated
            citizen-science sightings.
          </p>
        </div>

        <div>
          <div className="mb-3 text-xs font-bold tracking-wide text-muted-foreground uppercase">
            Explore
          </div>
          <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground">
              Home
            </Link>
            <Link
              to={{ pathname: "/", hash: "#featured-species" }}
              className="hover:text-foreground"
            >
              Species
            </Link>
            {HABITATS.map((h) => (
              <Link
                key={h.slug}
                to={{ pathname: "/", hash: `#${h.slug}` }}
                className="hover:text-foreground"
              >
                {h.name}
              </Link>
            ))}
            <Link to="/report" className="hover:text-foreground">
              Report a sighting
            </Link>
          </nav>
        </div>

        <div>
          <div className="mb-3 text-xs font-bold tracking-wide text-muted-foreground uppercase">
            Data & privacy
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Sightings are reviewed before they appear in the public record.
            Locations are shown at district level so animals are not put at
            risk. Thank you to the fishers, boatmen, and volunteers who report
            what they see.
          </p>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-5xl flex-col gap-1 px-6 py-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} RUDRA. All rights reserved.</p>
          <p>West Bengal, India</p>
        </div>
      </div>
    </footer>
  )
}
