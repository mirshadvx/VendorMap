import { cn } from "@/lib/utils"

function Input({ className, type = "text", ...props }) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-2xl border border-border-strong bg-card px-4 py-2 text-base text-foreground shadow-soft transition-[border-color,box-shadow,background-color] duration-200 outline-none placeholder:text-ink-faint hover:border-ink-faint/70 focus-visible:border-primary/60 focus-visible:ring-4 focus-visible:ring-primary/15 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60 aria-invalid:border-destructive aria-invalid:ring-destructive/15 md:text-[15px]",
        className,
      )}
      {...props}
    />
  )
}

export { Input }
