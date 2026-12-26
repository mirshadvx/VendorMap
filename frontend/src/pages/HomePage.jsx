import { useCallback, useMemo, useState } from "react"
import { useReducedMotion } from "motion/react"
import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import {
  CATEGORIES,
  DEMO_CENTER,
  SAMPLE_VENDORS,
} from "@/features/home/data/mockVendors"
import { AudienceSection } from "@/features/home/components/AudienceSection"
import { CommunitySection } from "@/features/home/components/CommunitySection"
import { FaqSection } from "@/features/home/components/FaqSection"
import { FinalCta } from "@/features/home/components/FinalCta"
import { HeroSection } from "@/features/home/components/HeroSection"
import { HowItWorks } from "@/features/home/components/HowItWorks"
import { NearbyVendors } from "@/features/home/components/NearbyVendors"
import { useGeolocation } from "@/hooks/useGeolocation"
import { distanceInKm } from "@/lib/format"
import { scrollToSection } from "@/lib/notify"

const categoryLabels = Object.fromEntries(
  CATEGORIES.map((category) => [category.id, category.label]),
)

export default function HomePage() {
  const prefersReducedMotion = useReducedMotion()
  const geolocation = useGeolocation()

  const [activeCategory, setActiveCategory] = useState("all")
  const [query, setQuery] = useState("")
  const [selectedVendorId, setSelectedVendorId] = useState(null)

  const userCoords =
    geolocation.status === "granted" ? geolocation.coords : null

  const isFarFromDemo = userCoords
    ? distanceInKm(userCoords, DEMO_CENTER) > 40
    : false

  const filteredVendors = useMemo(() => {
    const needle = query.trim().toLowerCase()

    return SAMPLE_VENDORS.filter((vendor) => {
      if (activeCategory !== "all" && vendor.category !== activeCategory) {
        return false
      }
      if (!needle) return true

      const haystack = [
        vendor.name,
        vendor.description,
        vendor.address,
        categoryLabels[vendor.category] ?? "",
        ...vendor.products.map((product) => product.name),
      ]

      return haystack.some((text) => text.toLowerCase().includes(needle))
    })
  }, [activeCategory, query])

  const handleSelectCategory = useCallback((categoryId) => {
    setActiveCategory(categoryId)
    setSelectedVendorId(null)
  }, [])

  const handleQueryChange = useCallback((value) => {
    setQuery(value)
    setSelectedVendorId(null)
  }, [])

  const getDistanceKm = useCallback(
    (vendor) =>
      distanceInKm(userCoords ?? DEMO_CENTER, {
        latitude: vendor.latitude,
        longitude: vendor.longitude,
      }),
    [userCoords],
  )

  const handleViewOnMap = useCallback(
    (vendorId) => {
      setSelectedVendorId(vendorId)
      scrollToSection("map-preview", {
        reducedMotion: prefersReducedMotion,
        block: "center",
      })
    },
    [prefersReducedMotion],
  )

  const handleViewDetails = useCallback(
    (vendorId) => {
      scrollToSection(`vendor-${vendorId}`, {
        reducedMotion: prefersReducedMotion,
        block: "center",
      })
    },
    [prefersReducedMotion],
  )

  const handleClearFilters = useCallback(() => {
    setActiveCategory("all")
    setQuery("")
    setSelectedVendorId(null)
  }, [])

  const handleClearQuery = useCallback(() => {
    setQuery("")
  }, [])

  const hasActiveFilters = activeCategory !== "all" || query.trim() !== ""

  return (
    <div
      id="top"
      className="relative min-h-screen overflow-x-clip bg-background text-foreground"
    >
      <a
        href="#main-content"
        className="sr-only z-[100] rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection
          vendors={filteredVendors}
          allCategories={CATEGORIES}
          selectedVendorId={selectedVendorId}
          onSelectVendor={setSelectedVendorId}
          onViewDetails={handleViewDetails}
          userCoords={userCoords}
        />

        <NearbyVendors
          allVendors={SAMPLE_VENDORS}
          filteredVendors={filteredVendors}
          categories={CATEGORIES}
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          query={query}
          onQueryChange={handleQueryChange}
          onClearQuery={handleClearQuery}
          geolocation={geolocation}
          isFarFromDemo={isFarFromDemo}
          distanceBasis={userCoords ? "from you" : "from city centre"}
          getDistanceKm={getDistanceKm}
          selectedVendorId={selectedVendorId}
          onViewOnMap={handleViewOnMap}
          onClearFilters={handleClearFilters}
          hasActiveFilters={hasActiveFilters}
        />

        <HowItWorks />
        <AudienceSection />
        <CommunitySection />
        <FaqSection />
        <FinalCta />
      </main>

      <Footer />
    </div>
  )
}
