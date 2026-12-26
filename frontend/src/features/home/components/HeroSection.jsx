import { lazy, Suspense } from "react"
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  MapPin,
  Sparkles,
} from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { scrollToSection } from "@/lib/notify"

// The Leaflet map is loaded as its own chunk to keep the first bundle small.
const VendorMap = lazy(() =>
  import("@/features/home/components/VendorMap").then((module) => ({
    default: module.VendorMap,
  })),
)

const heroHighlights = [
  "No account needed",
  "Free to explore",
  "Sample data only",
]

function MapSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="relative h-full w-full overflow-hidden bg-muted"
    >
      <Skeleton className="absolute inset-0 rounded-none" />
      <div className="absolute top-4 left-4 flex items-center gap-3 rounded-2xl border border-border bg-card/80 p-2.5 pr-5 shadow-card">
        <Skeleton className="size-9 rounded-xl" />
        <div className="space-y-2">
          <Skeleton className="h-2.5 w-24 rounded-full" />
          <Skeleton className="h-3.5 w-32 rounded-full" />
        </div>
      </div>
      <Skeleton className="absolute top-[38%] left-[22%] size-9 rounded-full" />
      <Skeleton className="absolute top-[56%] left-[48%] size-9 rounded-full" />
      <Skeleton className="absolute top-[30%] left-[68%] size-9 rounded-full" />
      <Skeleton className="absolute top-[68%] left-[74%] size-9 rounded-full" />
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-4">
        <Skeleton className="h-9 w-44 rounded-xl" />
        <Skeleton className="h-10 w-10 rounded-xl" />
      </div>
      <span className="sr-only">
        Loading the demo map. Sample vendors in Kozhikode, Kerala.
      </span>
    </div>
  )
}

export function HeroSection({
  vendors,
  allCategories,
  selectedVendorId,
  onSelectVendor,
  onViewDetails,
  userCoords,
}) {
  const prefersReducedMotion = useReducedMotion()

  const handleCta = (event, id) => {
    event.preventDefault()
    scrollToSection(id, { reducedMotion: prefersReducedMotion })
  }

  const entrance = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
            delay,
          },
        }

  return (
    <section
      aria-labelledby="hero-heading"
      className="vm-mesh relative isolate overflow-hidden pt-10 pb-16 sm:pt-14 lg:pt-16 lg:pb-24"
    >
      <div
        aria-hidden="true"
        className="vm-grid-lines pointer-events-none absolute inset-0 -z-10"
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 xl:gap-12">
        {/* Left: message and actions */}
        <div className="min-w-0 lg:col-span-6">
          <motion.p
            {...entrance(0)}
            className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-card/75 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-ink-soft uppercase shadow-soft backdrop-blur-md"
          >
            <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
            Your local market, reimagined
          </motion.p>

          <motion.h1
            id="hero-heading"
            {...entrance(0.06)}
            className="mt-6 text-[clamp(2rem,10.2vw,3.25rem)] leading-[1.04] font-semibold tracking-[-0.045em] text-foreground lg:text-[3rem] xl:text-[4rem]"
          >
            Good food.
            <br />
            <span className="text-gradient-accent">Great finds.</span>
            <br />
            Right around you.
          </motion.h1>

          <motion.p
            {...entrance(0.12)}
            className="mt-6 max-w-lg text-base leading-[1.7] text-ink-soft sm:text-lg"
          >
            VendorMap shows you where street vendors are, what they are selling
            and what it costs. Fresh, affordable food becomes easy to find,
            wherever the day takes you.
          </motion.p>

          <motion.div
            {...entrance(0.18)}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button asChild size="lg" className="h-12 w-full rounded-full px-6 sm:w-auto">
              <a
                href="#explore"
                onClick={(event) => handleCta(event, "explore")}
              >
                Find vendors near me
                <ArrowDownRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 w-full rounded-full border-border-strong bg-card/60 px-6 backdrop-blur-sm sm:w-auto"
            >
              <a
                href="#sellers"
                onClick={(event) => handleCta(event, "sellers")}
              >
                Become a seller
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
          </motion.div>

          <motion.ul
            {...entrance(0.22)}
            className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5 text-sm text-ink-soft"
            aria-label="Demo highlights"
          >
            {heroHighlights.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <span
                  className="grid size-4 place-items-center rounded-full bg-primary/12 text-primary"
                  aria-hidden="true"
                >
                  <Check className="size-2.5" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </motion.ul>

          <motion.p
            {...entrance(0.26)}
            className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground sm:text-sm"
          >
            <MapPin
              className="mt-0.5 size-4 shrink-0 text-highlight"
              aria-hidden="true"
            />
            <span>
              Now previewing in Kozhikode, Kerala. The vendors shown are
              fictional samples, not live listings.
            </span>
          </motion.p>
        </div>

        {/* Right: interactive map preview */}
        <motion.div {...entrance(0.1)} className="min-w-0 lg:col-span-6">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-5 -z-10 rounded-[2.5rem] bg-gradient-to-br from-primary/20 via-transparent to-highlight/15 blur-2xl"
            />

            <div
              id="map-preview"
              className="relative scroll-mt-24 overflow-hidden rounded-[1.75rem] border border-border-strong bg-card p-2 shadow-float ring-1 ring-foreground/5"
            >
              <div className="flex items-center gap-2 px-2 pt-1 pb-2.5">
                <span className="flex shrink-0 gap-1.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-border-strong" />
                  <span className="size-2.5 rounded-full bg-border-strong" />
                  <span className="size-2.5 rounded-full bg-primary/70" />
                </span>
                <span className="mx-auto truncate rounded-full border border-border bg-background/70 px-3 py-1 text-[11px] font-medium text-muted-foreground">
                  Interactive map · sample data
                </span>
              </div>

              <div className="h-[360px] overflow-hidden rounded-[1.2rem] bg-muted sm:h-[440px] lg:h-[552px]">
                <Suspense fallback={<MapSkeleton />}>
                  <VendorMap
                    vendors={vendors}
                    allCategories={allCategories}
                    selectedVendorId={selectedVendorId}
                    onSelectVendor={onSelectVendor}
                    onViewDetails={onViewDetails}
                    userCoords={userCoords}
                  />
                </Suspense>
              </div>

              <div className="pointer-events-none absolute bottom-6 left-6 z-[900] hidden max-w-[250px] items-start gap-2.5 rounded-2xl border border-border-strong bg-card/88 px-3.5 py-3 shadow-float backdrop-blur-md md:flex">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-highlight"
                  aria-hidden="true"
                />
                <p className="text-xs leading-relaxed text-ink-soft">
                  Select any marker to preview sample products and prices.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
