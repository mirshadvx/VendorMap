import { CategoryIcon } from "@/features/home/components/CategoryIcon"
import { cn } from "@/lib/utils"

/**
 * Category filter chips. Filters the sample vendor cards and the
 * matching markers on the map.
 */
export function CategoryFilter({ categories, activeCategory, counts, onSelect }) {
  return (
    <div
      role="group"
      aria-label="Filter sample vendors by category"
      className="flex flex-wrap gap-2"
    >
      {categories.map((category) => {
        const isActive = category.id === activeCategory
        const count = counts[category.id] ?? 0

        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(category.id)}
            className={cn(
              "inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-[color,background-color,border-color,box-shadow,transform] duration-200 ease-smooth focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-px",
              isActive
                ? "border-primary bg-primary text-primary-foreground shadow-glow"
                : "border-border bg-card text-ink-soft shadow-soft hover:-translate-y-0.5 hover:border-border-strong hover:text-foreground active:translate-y-0",
            )}
          >
            <CategoryIcon category={category} className="size-4 shrink-0" />
            <span>{category.label}</span>
            <span
              className={cn(
                "rounded-full px-1.5 py-0.5 text-[11px] leading-none font-semibold tabular-nums",
                isActive
                  ? "bg-primary-foreground/15 text-primary-foreground"
                  : "bg-muted text-muted-foreground",
              )}
            >
              {count}
            </span>
          </button>
        )
      })}
    </div>
  )
}
