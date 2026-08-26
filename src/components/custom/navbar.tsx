import { Languages } from "lucide-react"
import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useLanguage } from "@/lib/language"

// const NAV_LINKS = [
//   { to: { pathname: "/", hash: "#featured-species" }, label: "Species" },
//   { to: { pathname: "/", hash: "#habitats" }, label: "Habitats" },
//   { to: "/report", label: "Report a sighting" },
// ] as const

export function Navbar() {
  const { language, setLanguage } = useLanguage()
  const { pathname } = useLocation()
  const isHome = pathname === "/"
  const isReport = pathname === "/report"
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    if (!isHome) return
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [isHome])

  // Transparent, white text over the hero - only at the top of the home page.
  const overlay = isHome && !scrolled

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
          overlay
            ? "border-b border-transparent bg-transparent text-white"
            : "border-b border-border bg-white/95 text-foreground backdrop-blur"
        )}
      >
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4 sm:px-8">
          <Link to="/" className="flex min-w-0 items-center gap-2">
            <img
              src="/app-logo.png"
              alt="River Users Dolphin Reporting App (RUDRA)"
              className="size-9 shrink-0 rounded-full bg-white p-0.5"
            />
            <span className="min-w-0">
              <span
                className={cn(
                  "block truncate text-sm font-bold tracking-tight sm:text-base",
                  overlay ? "text-white" : "text-foreground"
                )}
              >
                RUDRA
              </span>
              <span
                className={cn(
                  "hidden truncate text-[10px] leading-tight sm:block",
                  overlay ? "text-white/75" : "text-muted-foreground"
                )}
              >
                River Users Dolphin Reporting App
              </span>
            </span>
          </Link>

          {/* <nav
            className={cn(
              "hidden items-center gap-5 text-sm font-medium md:flex",
              overlay ? "text-white/85" : "text-muted-foreground"
            )}
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className={cn(
                  "whitespace-nowrap transition-colors",
                  overlay
                    ? "hover:text-white"
                    : "hover:text-foreground",
                  pathname === "/report" && item.to === "/report"
                    ? overlay
                      ? "text-white"
                      : "text-foreground"
                    : undefined
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav> */}

          <div className="flex shrink-0 items-center gap-2">
            {/* <Link
              to="/report"
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-medium md:hidden",
                overlay ? "bg-white/15 text-white" : "bg-[#0297A6] text-white"
              )}
            >
              Report
            </Link> */}
            {isReport && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setLanguage(language === "en" ? "bn" : "en")}
                className={cn(
                  "shrink-0 gap-2 bg-transparent",
                  overlay
                    ? "border-white/30 text-white hover:bg-white/10 hover:text-white"
                    : "border-border text-foreground hover:bg-muted"
                )}
              >
                <Languages className="size-4" />
                {language === "en" ? "বাংলা" : "English"}
              </Button>
            )}
          </div>
        </div>
      </header>
      <div className="h-14" />
    </>
  )
}
