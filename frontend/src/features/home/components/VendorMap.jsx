import { Component, useEffect, useMemo, useRef, useState } from "react"
import L from "leaflet"
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  ZoomControl,
  useMap,
} from "react-leaflet"
import { AlertTriangle, LocateFixed, MapPin, Store, X } from "lucide-react"
import { useReducedMotion } from "motion/react"
import { Skeleton } from "@/components/ui/skeleton"
import { DEMO_CENTER } from "@/features/home/data/mockVendors"
import {
  availabilityLabel,
  formatINR,
  formatRelativeTime,
} from "@/lib/format"
import { cn } from "@/lib/utils"

const STORE_ICON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 9.5 5.2 4h13.6l1.7 5.5"/><path d="M4.5 9.5V20h15V9.5"/><path d="M9.5 20v-5.5h5V20"/><path d="M3.5 9.5h17"/></svg>`

function createVendorIcon(selected) {
  return L.divIcon({
    className: cn("vm-marker", selected && "vm-marker--selected"),
    html: `<span class="vm-marker__pin">${STORE_ICON_SVG}</span>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -22],
  })
}

const userLocationIcon = L.divIcon({
  className: "vm-user-marker",
  html: `<span class="vm-user-marker__wrap"><span class="vm-user-marker__pulse"></span><span class="vm-user-marker__dot"></span></span>`,
  iconSize: [36, 36],
  iconAnchor: [18, 18],
  popupAnchor: [0, -18],
})

/** Moves the map to the selected vendor or to the user's location. */
function MapFocus({ selectedVendor, userCoords, userFocusToken, reducedMotion }) {
  const map = useMap()

  useEffect(() => {
    if (!selectedVendor) return
    map.flyTo(
      [selectedVendor.latitude, selectedVendor.longitude],
      15,
      {
        animate: !reducedMotion,
        duration: reducedMotion ? 0 : 0.8,
      },
    )
  }, [selectedVendor, map, reducedMotion])

  useEffect(() => {
    if (!userFocusToken || !userCoords) return
    map.flyTo([userCoords.latitude, userCoords.longitude], 13, {
      animate: !reducedMotion,
      duration: reducedMotion ? 0 : 0.8,
    })
  }, [userFocusToken, userCoords, map, reducedMotion])

  return null
}

function VendorMarker({ vendor, selected, onSelect, onViewDetails, categoryLabel }) {
  const markerRef = useRef(null)
  const icon = useMemo(() => createVendorIcon(selected), [selected])

  useEffect(() => {
    if (selected && markerRef.current) {
      markerRef.current.openPopup()
    }
  }, [selected, vendor.id])

  return (
    <Marker
      ref={markerRef}
      position={[vendor.latitude, vendor.longitude]}
      icon={icon}
      title={`Sample vendor: ${vendor.name}`}
      alt={`Sample vendor: ${vendor.name}`}
      riseOnHover
      keyboard
      eventHandlers={{
        click: () => onSelect(vendor.id),
      }}
    >
      <Popup autoPan={false}>
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-3">
            <span className="rounded-full bg-primary/12 px-2 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-primary uppercase">
              Sample vendor
            </span>
            <span className="text-[11px] text-muted-foreground">
              {formatRelativeTime(vendor.updatedAt)}
            </span>
          </div>
          <div>
            <p className="pr-4 font-heading text-sm font-semibold text-foreground">
              {vendor.name}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {categoryLabel} · {availabilityLabel(vendor.availability)}
            </p>
          </div>
          <ul className="space-y-1 rounded-xl border border-border bg-background/70 px-2.5 py-2">
            {vendor.products.slice(0, 2).map((product) => (
              <li
                key={product.id}
                className="flex items-baseline justify-between gap-3 text-xs"
              >
                <span className="text-ink-soft">{product.name}</span>
                <span className="font-semibold whitespace-nowrap text-highlight">
                  {formatINR(product.price)}
                  <span className="ml-1 font-normal text-muted-foreground">
                    {product.unit}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <p className="flex items-start gap-1.5 text-[11px] leading-snug text-muted-foreground">
            <MapPin className="mt-px size-3 shrink-0" aria-hidden="true" />
            {vendor.address}
          </p>
          {onViewDetails && (
            <button
              type="button"
              onClick={() => onViewDetails(vendor.id)}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-border-strong bg-card px-3 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              View vendor details
            </button>
          )}
        </div>
      </Popup>
    </Marker>
  )
}

/** Catches unexpected map failures and shows a readable fallback. */
class MapErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="grid h-full w-full place-items-center bg-card p-6 text-center">
          <div className="max-w-xs">
            <span
              className="mx-auto grid size-12 place-items-center rounded-2xl bg-highlight/10 text-highlight"
              aria-hidden="true"
            >
              <AlertTriangle className="size-6" />
            </span>
            <p className="mt-4 font-heading text-base font-semibold text-foreground">
              The map could not load
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              You can still browse every sample vendor in the vendor list on
              this page.
            </p>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

/**
 * Interactive OpenStreetMap preview for sample vendors in Kozhikode.
 * Keeps one stable Leaflet instance and updates markers and focus from props.
 */
export function VendorMap({
  vendors,
  allCategories,
  selectedVendorId,
  onSelectVendor,
  onViewDetails,
  userCoords,
  className,
}) {
  const prefersReducedMotion = useReducedMotion()
  const [mapReady, setMapReady] = useState(false)
  const [tileError, setTileError] = useState(false)
  const [userFocusToken, setUserFocusToken] = useState(0)
  const containerRef = useRef(null)

  // Hide the loading overlay as soon as the first tile is painted, with a
  // safety timeout so a slow or blocked tile host never traps the overlay.
  useEffect(() => {
    if (mapReady) return undefined

    const hasVisibleTile = () =>
      Boolean(containerRef.current?.querySelector(".leaflet-tile-loaded"))

    if (hasVisibleTile()) {
      setMapReady(true)
      return undefined
    }

    const poll = window.setInterval(() => {
      if (hasVisibleTile()) {
        setMapReady(true)
        window.clearInterval(poll)
      }
    }, 200)
    const timeout = window.setTimeout(() => setMapReady(true), 6000)

    return () => {
      window.clearInterval(poll)
      window.clearTimeout(timeout)
    }
  }, [mapReady])

  const selectedVendor = vendors.find((v) => v.id === selectedVendorId) ?? null

  const categoryLabelById = useMemo(
    () => Object.fromEntries(allCategories.map((c) => [c.id, c.label])),
    [allCategories],
  )

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Map of sample street vendors in Kozhikode, Kerala"
      className={cn(
        "vendor-map relative isolate h-full w-full overflow-hidden",
        className,
      )}
    >
      <MapErrorBoundary>
        <MapContainer
          center={[DEMO_CENTER.latitude, DEMO_CENTER.longitude]}
          zoom={13}
          minZoom={10}
          maxZoom={19}
          scrollWheelZoom={false}
          zoomControl={false}
          attributionControl
          className="h-full w-full"
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors'
            maxZoom={19}
            eventHandlers={{
              load: () => setMapReady(true),
              tileload: () => setMapReady(true),
              tileerror: () => setTileError(true),
            }}
          />
          <ZoomControl position="bottomright" />
          <MapFocus
            selectedVendor={selectedVendor}
            userCoords={userCoords}
            userFocusToken={userFocusToken}
            reducedMotion={Boolean(prefersReducedMotion)}
          />

          {vendors.map((vendor) => (
            <VendorMarker
              key={vendor.id}
              vendor={vendor}
              categoryLabel={categoryLabelById[vendor.category] ?? "Vendor"}
              selected={vendor.id === selectedVendorId}
              onSelect={onSelectVendor}
              onViewDetails={onViewDetails}
            />
          ))}

          {userCoords && (
            <Marker
              position={[userCoords.latitude, userCoords.longitude]}
              icon={userLocationIcon}
              title="Your approximate location"
              alt="Your approximate location"
              zIndexOffset={400}
            >
              <Popup autoPan={false}>
                <div className="space-y-1">
                  <p className="font-heading text-sm font-semibold text-foreground">
                    Your approximate location
                  </p>
                  <p className="text-xs leading-snug text-muted-foreground">
                    Shared only for this visit. VendorMap does not track you
                    in the background.
                  </p>
                </div>
              </Popup>
            </Marker>
          )}
        </MapContainer>
      </MapErrorBoundary>

      {/* Floating map summary */}
      <div className="pointer-events-none absolute top-3 left-3 z-[900] w-[calc(100%-4.5rem)] max-w-[245px] sm:top-4 sm:left-4">
        <div className="pointer-events-auto flex items-center gap-3 rounded-2xl border border-border-strong bg-card/90 p-2.5 pr-3.5 shadow-float backdrop-blur-md">
          <span
            className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground"
            aria-hidden="true"
          >
            <Store className="size-[18px]" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[10px] font-semibold tracking-[0.14em] text-primary uppercase">
              Demo map · Kozhikode
            </p>
            <p className="truncate text-sm font-medium text-foreground">
              {vendors.length === 0
                ? "No sample vendors shown"
                : `${vendors.length} sample vendor${vendors.length === 1 ? "" : "s"}`}
            </p>
          </div>
        </div>
      </div>

      {userCoords && (
        <button
          type="button"
          onClick={() => setUserFocusToken((token) => token + 1)}
          aria-label="Centre map on my location"
          title="Centre map on my location"
          className="absolute top-3 right-3 z-[900] grid size-11 place-items-center rounded-xl border border-border-strong bg-card/90 text-foreground shadow-float backdrop-blur-md transition-colors hover:border-highlight/60 hover:text-highlight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:top-4 sm:right-4"
        >
          <LocateFixed className="size-[18px]" aria-hidden="true" />
        </button>
      )}

      {/* Loading skeleton, shown until the first tiles are painted */}
      {!mapReady && (
        <div
          className="pointer-events-none absolute inset-0 z-[950] overflow-hidden bg-muted"
          role="status"
          aria-live="polite"
        >
          <Skeleton className="absolute inset-0 rounded-none" />
          <div className="absolute top-4 left-4 flex items-center gap-3 rounded-2xl border border-border bg-card/85 p-2.5 pr-5 shadow-card">
            <Skeleton className="size-10 rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-2.5 w-24 rounded-full" />
              <Skeleton className="h-3.5 w-32 rounded-full" />
            </div>
          </div>
          <Skeleton className="absolute top-[36%] left-[22%] size-9 rounded-full" />
          <Skeleton className="absolute top-[55%] left-[44%] size-9 rounded-full" />
          <Skeleton className="absolute top-[30%] left-[66%] size-9 rounded-full" />
          <Skeleton className="absolute top-[68%] left-[74%] size-9 rounded-full" />
          <div className="absolute right-4 bottom-10 hidden flex-col gap-1 sm:flex">
            <Skeleton className="size-10 rounded-t-xl rounded-b-none" />
            <Skeleton className="size-10 rounded-t-none rounded-b-xl" />
          </div>
          <Skeleton className="absolute bottom-2 left-2 h-6 w-44 rounded-lg" />
          <span className="sr-only">
            Loading the demo map. Sample vendors in Kozhikode, Kerala.
          </span>
        </div>
      )}

      {/* Tile error state */}
      {tileError && (
        <div
          role="alert"
          className="absolute inset-x-3 bottom-12 z-[960] flex items-start gap-2.5 rounded-2xl border border-highlight/30 bg-card/95 p-3 text-xs leading-relaxed text-ink-soft shadow-float backdrop-blur-md sm:inset-x-auto sm:right-4 sm:max-w-[270px]"
        >
          <AlertTriangle
            className="mt-0.5 size-4 shrink-0 text-highlight"
            aria-hidden="true"
          />
          <p className="flex-1">
            Some map tiles did not load. Check your connection. The vendor
            list still works.
          </p>
          <button
            type="button"
            onClick={() => setTileError(false)}
            aria-label="Dismiss map warning"
            className="-my-2 -mr-2 grid size-11 shrink-0 place-items-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}
