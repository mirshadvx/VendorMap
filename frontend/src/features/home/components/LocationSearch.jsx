import {
  CircleCheck,
  Info,
  LoaderCircle,
  LocateFixed,
  Search,
  TriangleAlert,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

function getStatusMessage(geolocation, isFarFromDemo) {
  switch (geolocation.status) {
    case "requesting":
      return {
        tone: "info",
        text: "Waiting for your browser to share your approximate location…",
      }
    case "granted":
      return {
        tone: "success",
        text: isFarFromDemo
          ? "Location on. You seem to be outside Kozhikode, where the sample vendors are. Distances are measured from your current position."
          : "Location on. Distances are approximate and measured from your current position.",
      }
    case "denied":
      return {
        tone: "warning",
        text: "Location access was denied. You can allow it in your browser settings, or keep browsing with distances from Kozhikode city centre.",
      }
    case "unavailable":
      return {
        tone: "warning",
        text: "This browser does not support location access. Distances are shown from Kozhikode city centre.",
      }
    case "error":
      return {
        tone: "warning",
        text: `${geolocation.error} Distances are shown from Kozhikode city centre.`,
      }
    default:
      return {
        tone: "idle",
        text: "Search filters the sample vendors on this page. Distances are measured from Kozhikode city centre until you share your location.",
      }
  }
}

const toneConfig = {
  idle: {
    wrapper: "text-muted-foreground",
    icon: "text-muted-foreground",
    Icon: Info,
  },
  info: {
    wrapper: "border-border bg-background/70 px-3.5 py-2.5 text-ink-soft",
    icon: "text-muted-foreground",
    Icon: Info,
  },
  success: {
    wrapper: "border-success/25 bg-success/8 px-3.5 py-2.5 text-ink-soft",
    icon: "text-success",
    Icon: CircleCheck,
  },
  warning: {
    wrapper: "border-highlight/25 bg-highlight/8 px-3.5 py-2.5 text-ink-soft",
    icon: "text-highlight",
    Icon: TriangleAlert,
  },
}

/**
 * Search and location controls for the demonstration vendor list.
 * Search filters the mock dataset only; it is not a global address search.
 */
export function LocationSearch({
  query,
  onQueryChange,
  onClearQuery,
  geolocation,
  isFarFromDemo,
}) {
  const message = getStatusMessage(geolocation, isFarFromDemo)
  const isRequesting = geolocation.status === "requesting"
  const isGranted = geolocation.status === "granted"
  const tone = toneConfig[message.tone] ?? toneConfig.idle
  const StatusIcon = isRequesting ? LoaderCircle : tone.Icon

  return (
    <div className="space-y-3.5">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative min-w-0 flex-1">
          <label htmlFor="vendor-search" className="sr-only">
            Search sample vendors by name, product or area
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-ink-faint"
            aria-hidden="true"
          />
          <Input
            id="vendor-search"
            type="text"
            role="searchbox"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            spellCheck="false"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search vendor, product or area"
            aria-describedby="vendor-search-status"
            className={cn("h-14 pl-12", query ? "pr-14" : "pr-4")}
          />
          {query && (
            <button
              type="button"
              onClick={onClearQuery}
              aria-label="Clear search"
              className="absolute top-1/2 right-1.5 grid size-11 -translate-y-1/2 place-items-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <Button
          type="button"
          variant="secondary"
          size="lg"
          onClick={geolocation.requestLocation}
          loading={isRequesting}
          loadingText="Finding you…"
          className="h-14 shrink-0 rounded-2xl px-5"
        >
          <LocateFixed className="size-4" aria-hidden="true" />
          Use my location
        </Button>
      </div>

      <div
        id="vendor-search-status"
        role="status"
        aria-live="polite"
        className={cn(
          "flex flex-wrap items-start gap-x-3 gap-y-1.5 rounded-xl border border-transparent text-sm leading-relaxed transition-colors",
          tone.wrapper,
        )}
      >
        <p className="flex min-w-0 flex-1 items-start gap-2">
          <StatusIcon
            className={cn(
              "mt-0.5 size-4 shrink-0",
              tone.icon,
              isRequesting && "animate-spin",
            )}
            aria-hidden="true"
          />
          <span>{message.text}</span>
        </p>
        {isGranted && (
          <button
            type="button"
            onClick={geolocation.clearLocation}
            className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-medium text-ink-soft underline decoration-border-strong underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Stop using my location
          </button>
        )}
      </div>
    </div>
  )
}
