import { useMemo } from "react"
import { Info, SearchX, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/shared/Reveal"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { CategoryFilter } from "@/features/home/components/CategoryFilter"
import { LocationSearch } from "@/features/home/components/LocationSearch"
import { VendorCard } from "@/features/home/components/VendorCard"

export function NearbyVendors({
  allVendors,
  filteredVendors,
  categories,
  activeCategory,
  onSelectCategory,
  query,
  onQueryChange,
  onClearQuery,
  geolocation,
  isFarFromDemo,
  distanceBasis,
  getDistanceKm,
  selectedVendorId,
  onViewOnMap,
  onClearFilters,
  hasActiveFilters,
}) {
  const counts = useMemo(() => {
    const base = { all: allVendors.length }
    for (const category of categories) {
      if (category.id === "all") continue
      base[category.id] = allVendors.filter(
        (vendor) => vendor.category === category.id,
      ).length
    }
    return base
  }, [allVendors, categories])

  return (
    <section
      id="explore"
      aria-labelledby="explore-heading"
      className="scroll-mt-16 border-t border-border bg-background py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Explore the demo"
          title={
            <span id="explore-heading">
              Fresh finds,{" "}
              <span className="text-gradient-accent">close to home.</span>
            </span>
          }
          description="Search the sample vendors of Kozhikode, pick a category and see matching stalls on the map. Every vendor in this list is demonstration data."
        />

        <Reveal className="mt-8" delay={0.04}>
          <div className="flex items-start gap-3 rounded-2xl border border-highlight/20 bg-highlight/6 px-4 py-3.5 text-sm leading-relaxed text-ink-soft">
            <span
              className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg bg-highlight/12 text-highlight"
              aria-hidden="true"
            >
              <Info className="size-3.5" />
            </span>
            <p>
              <strong className="font-semibold text-foreground">
                Demonstration data:
              </strong>{" "}
              all vendors, products, prices and locations on this page are
              samples for Kozhikode, Kerala. They are not real or live
              listings.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-5" delay={0.06}>
          <div className="overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-card">
            <div className="p-4 sm:p-5">
              <LocationSearch
                query={query}
                onQueryChange={onQueryChange}
                onClearQuery={onClearQuery}
                geolocation={geolocation}
                isFarFromDemo={isFarFromDemo}
              />
            </div>
            <div className="border-t border-border bg-background/50 p-4 sm:p-5">
              <CategoryFilter
                categories={categories}
                activeCategory={activeCategory}
                counts={counts}
                onSelect={onSelectCategory}
              />
            </div>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p
              className="text-sm font-medium text-foreground"
              role="status"
              aria-live="polite"
            >
              Showing{" "}
              <span className="font-semibold text-primary">
                {filteredVendors.length}
              </span>{" "}
              of {allVendors.length} sample vendors
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              This list is the accessible alternative to the map. Every marker
              shown on the map appears here.
            </p>
          </div>
          {hasActiveFilters && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              className="h-11 w-fit shrink-0 rounded-full px-4"
            >
              <X className="size-4" aria-hidden="true" />
              Clear all filters
            </Button>
          )}
        </div>

        {filteredVendors.length > 0 ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3 xl:gap-6">
            {filteredVendors.map((vendor, index) => {
              const category = categories.find(
                (item) => item.id === vendor.category,
              )
              return (
                <Reveal
                  key={vendor.id}
                  className="h-full"
                  delay={Math.min(index, 5) * 0.05}
                >
                  <VendorCard
                    vendor={vendor}
                    category={category}
                    distanceKm={getDistanceKm(vendor)}
                    distanceBasis={distanceBasis}
                    isSelected={vendor.id === selectedVendorId}
                    onViewOnMap={onViewOnMap}
                  />
                </Reveal>
              )
            })}
          </div>
        ) : (
          <div className="mt-6 rounded-[1.75rem] border border-dashed border-border-strong bg-card px-6 py-16 text-center shadow-soft">
            <span
              className="mx-auto grid size-14 place-items-center rounded-2xl bg-muted text-muted-foreground"
              aria-hidden="true"
            >
              <SearchX className="size-6" />
            </span>
            <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-foreground">
              No sample vendors match
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              Try a different category or search term. All demonstration
              vendors are located in Kozhikode, Kerala.
            </p>
            <Button
              type="button"
              onClick={onClearFilters}
              className="mt-6 rounded-full px-5"
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
