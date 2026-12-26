import { ArrowRight, Store } from "lucide-react"
import { useReducedMotion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/shared/Reveal"
import { scrollToSection } from "@/lib/notify"

export function FinalCta() {
  const prefersReducedMotion = useReducedMotion()

  const handleCta = (event, id) => {
    event.preventDefault()
    scrollToSection(id, { reducedMotion: prefersReducedMotion })
  }

  return (
    <section
      id="get-started"
      aria-labelledby="get-started-heading"
      className="border-t border-border bg-background py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="vm-cta-glow relative overflow-hidden rounded-[2rem] border border-border-strong bg-card px-6 py-16 text-center shadow-float sm:px-10 sm:py-20 lg:px-16">
            <div
              aria-hidden="true"
              className="vm-dot-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(72%_68%_at_50%_45%,black,transparent)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 left-1/2 h-64 w-[38rem] max-w-[160%] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
            />

            <div className="relative mx-auto max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-primary uppercase backdrop-blur-sm">
                <span
                  className="size-1.5 rounded-full bg-primary"
                  aria-hidden="true"
                />
                Get started
              </p>
              <h2
                id="get-started-heading"
                className="mt-5 text-3xl leading-[1.06] font-semibold tracking-[-0.04em] text-foreground sm:text-5xl lg:text-[3.3rem]"
              >
                Your next fresh find is{" "}
                <span className="text-gradient-accent">
                  just around the corner.
                </span>
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-base leading-[1.7] text-muted-foreground sm:text-lg">
                Explore the demonstration map today. Live listings, accounts
                and location updates arrive in the next phase.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-12 w-full rounded-full px-6 sm:w-auto">
                  <a
                    href="#explore"
                    onClick={(event) => handleCta(event, "explore")}
                  >
                    Explore the demo map
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-12 w-full rounded-full border-border-strong bg-background/60 px-6 backdrop-blur-sm sm:w-auto"
                >
                  <a
                    href="#sellers"
                    onClick={(event) => handleCta(event, "sellers")}
                  >
                    <Store className="size-4" aria-hidden="true" />
                    I want to sell
                  </a>
                </Button>
              </div>

              <p className="mt-5 text-xs text-muted-foreground">
                No account needed for the demo. Sample data only.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
