import { cn } from "@/lib/utils"
import { Reveal } from "@/components/shared/Reveal"

/** Shared section header: eyebrow pill, strong heading, short description. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  titleClassName,
}) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-primary uppercase shadow-soft backdrop-blur-sm">
          <span
            className="inline-block size-1.5 rounded-full bg-primary"
            aria-hidden="true"
          />
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "text-3xl leading-[1.08] font-semibold tracking-[-0.035em] text-foreground sm:text-4xl lg:text-[2.85rem]",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base leading-[1.65] text-muted-foreground sm:text-[17px]">
          {description}
        </p>
      )}
    </Reveal>
  )
}
