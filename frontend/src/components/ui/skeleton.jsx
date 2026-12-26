import { cn } from "@/lib/utils"

/** Shimmer placeholder for content that is still loading. */
function Skeleton({ className, ...props }) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn("vm-shimmer rounded-lg", className)}
      {...props}
    />
  )
}

export { Skeleton }
