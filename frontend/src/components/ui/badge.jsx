import { cva } from "class-variance-authority"
import { Slot } from "radix-ui"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "group/badge inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.08em] whitespace-nowrap uppercase transition-colors [&_svg]:pointer-events-none [&_svg]:size-3.5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "border-primary/20 bg-primary/10 text-primary [a]:hover:bg-primary/15",
        secondary:
          "border-border bg-muted text-ink-soft [a]:hover:bg-secondary/80",
        outline:
          "border-border-strong bg-transparent text-ink-soft [a]:hover:bg-muted [a]:hover:text-foreground",
        highlight:
          "border-highlight/20 bg-highlight/10 text-highlight [a]:hover:bg-highlight/15",
        glass:
          "border-border-strong bg-card/80 text-foreground shadow-soft backdrop-blur-md",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

function Badge({ className, variant = "default", asChild = false, ...props }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge }
