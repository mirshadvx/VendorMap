import { MapPin } from "lucide-react"
import { cn } from "@/lib/utils"

/** VendorMap wordmark: primary map-pin tile with the brand name. */
export function Logo({ className, onClick, asLink = true }) {
  const content = (
    <>
      <span
        className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-glow ring-1 ring-primary/30"
        aria-hidden="true"
      >
        <MapPin className="size-5" strokeWidth={2.4} />
      </span>
      <span className="font-heading text-lg font-semibold tracking-[-0.03em] text-foreground">
        Vendor<span className="text-primary">Map</span>
      </span>
    </>
  )

  const classes = cn(
    "inline-flex min-h-11 items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
    className,
  )

  if (!asLink) {
    return <span className={classes}>{content}</span>
  }

  return (
    <a
      href="#top"
      className={classes}
      aria-label="VendorMap home"
      onClick={onClick}
    >
      {content}
    </a>
  )
}
