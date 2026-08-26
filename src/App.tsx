import { useEffect } from "react"
import { Route, Routes, useLocation } from "react-router-dom"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { HomePage } from "@/components/custom/home-page"
import { Navbar } from "@/components/custom/navbar"
import { SightingForm } from "@/components/custom/sighting-form"
import { SiteFooter } from "@/components/custom/site-footer"
import { SpeciesDetailPage } from "@/components/custom/species-detail-page"
import { Toaster } from "@/components/ui/sonner"
import { LanguageProvider } from "@/lib/language"

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity,
      refetchOnWindowFocus: false,
    },
  },
})

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "")
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
      return
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <div className="min-h-screen bg-muted/40">
          <Navbar />
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/species/:key" element={<SpeciesDetailPage />} />
            <Route
              path="/report"
              element={
                <main className="mx-3 my-4 max-w-4xl rounded-lg bg-background pb-8 ring-1 ring-border sm:mx-auto sm:my-8">
                  <SightingForm />
                </main>
              }
            />
          </Routes>
          <SiteFooter />
        </div>
        <Toaster />
      </LanguageProvider>
    </QueryClientProvider>
  )
}

export default App
