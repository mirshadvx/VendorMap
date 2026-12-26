import { Clock, MapPin, MapPinned, Navigation, Radar } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CategoryIcon } from "@/features/home/components/CategoryIcon"
import {
  availabilityLabel,
  formatDistance,
  formatINR,
  formatRelativeTime,
} from "@/lib/format"
import { cn } from "@/lib/utils"

/**
 * Reusable vendor card for the demonstration dataset.
 * Shows sample products, prices in INR, availability and approximate distance.
 */
export function VendorCard({
  vendor,
  category,
  distanceKm,
  distanceBasis,
  isSelected,
  onViewOnMap,
}) {
  const prefersReducedMotion = useReducedMotion()
  const isActive = vendor.availability === "available"
  const topProducts = vendor.products.slice(0, 2)
  const extraProductCount = vendor.products.length - topProducts.length
  const distanceText = formatDistance(distanceKm)

  return (
    <motion.article
      id={`vendor-${vendor.id}`}
      whileHover={prefersReducedMotion ? undefined : { y: -5 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[1.5rem] border bg-card shadow-card transition-[border-color,box-shadow] duration-300 hover:shadow-float",
        isSelected
          ? "border-primary/60 ring-2 ring-primary/25"
          : "border-border hover:border-border-strong",
      )}
      aria-label={`${vendor.name}, sample vendor`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <img
          src={vendor.image}
          alt={`Sample vendor stall: ${vendor.name} in Kozhikode`}
          width="600"
          height="375"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-[1.04]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-black/10"
          aria-hidden="true"
        />

        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#F7F7F2] backdrop-blur-md">
          <CategoryIcon
            category={category}
            className="size-3.5 text-leaf-400"
          />
          {category?.label ?? "Vendor"}
        </span>
        <span className="absolute top-3 right-3 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[11px] font-medium tracking-wide text-[#F7F7F2]/90 backdrop-blur-md">
          Sample data
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg leading-snug font-semibold tracking-[-0.02em] text-foreground">
              {vendor.name}
            </h3>
            <Badge
              variant="secondary"
              className="mt-0.5 shrink-0 px-2 py-0 text-[10px] tracking-[0.06em] normal-case"
            >
              <span
                className={cn(
                  "size-1.5 rounded-full",
                  isActive ? "bg-success" : "bg-highlight",
                )}
                aria-hidden="true"
              />
              {isActive ? "Available" : "Limited"}
            </Badge>
          </div>
          <p className="mt-1.5 flex items-start gap-1.5 text-xs leading-relaxed text-muted-foreground">
            <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
            {vendor.address}
          </p>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink-soft">
            {vendor.description}
          </p>
        </div>

        <ul
          className="divide-y divide-border rounded-2xl border border-border bg-background/60"
          aria-label={`Sample products at ${vendor.name}`}
        >
          {topProducts.map((product) => (
            <li
              key={product.id}
              className="flex items-baseline justify-between gap-3 px-3.5 py-2.5"
            >
              <span className="text-sm text-ink-soft">{product.name}</span>
              <span className="text-sm font-semibold whitespace-nowrap text-highlight tabular-nums">
                {formatINR(product.price)}
                <span className="ml-1 text-xs font-normal text-muted-foreground">
                  {product.unit}
                </span>
              </span>
            </li>
          ))}
        </ul>
        {extraProductCount > 0 && (
          <p className="-mt-1.5 text-xs text-muted-foreground">
            + {extraProductCount} more sample product
            {extraProductCount === 1 ? "" : "s"} on the map
          </p>
        )}

        <div className="mt-auto space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-ink-soft">
              <span
                className={cn(
                  "size-2 rounded-full",
                  isActive ? "bg-success" : "bg-highlight",
                )}
                aria-hidden="true"
              />
              {availabilityLabel(vendor.availability)}
            </span>
            {distanceText && (
              <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                <Navigation className="size-3.5" aria-hidden="true" />
                Approx. {distanceText} {distanceBasis}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between gap-3 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5" aria-hidden="true" />
              Sample updated {formatRelativeTime(vendor.updatedAt)}
            </span>
            <span className="inline-flex items-center gap-1">
              <Radar className="size-3.5" aria-hidden="true" />
              Demo
            </span>
          </div>

          <Button
            type="button"
            variant={isSelected ? "default" : "secondary"}
            onClick={() => onViewOnMap(vendor.id)}
            aria-pressed={isSelected}
            className="w-full rounded-xl"
          >
            <MapPinned className="size-4" aria-hidden="true" />
            {isSelected ? "Selected on map" : "View on map"}
          </Button>
        </div>
      </div>
    </motion.article>
  )
}
