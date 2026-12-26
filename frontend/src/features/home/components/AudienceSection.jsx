import { ArrowRight, ArrowUpRight, Check, ShoppingBasket, Store } from "lucide-react"
import { useReducedMotion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/shared/Reveal"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { notifyComingSoon, scrollToSection } from "@/lib/notify"

const buyerPoints = [
  {
    title: "Discover fresh produce",
    text: "Find fruits, vegetables, snacks and more near you.",
  },
  {
    title: "Compare prices",
    text: "Check product prices before you step out.",
  },
  {
    title: "Find convenient locations",
    text: "See which stalls sit closest to your route.",
  },
  {
    title: "Support local sellers",
    text: "Spend your money with people in your own neighbourhood.",
  },
]

const sellerPoints = [
  {
    title: "Publish your location",
    text: "Share where you are selling today in a few taps.",
  },
  {
    title: "Reach nearby customers",
    text: "Show up when people look for vendors around them.",
  },
  {
    title: "Update products and prices",
    text: "Keep your stall information current as the day changes.",
  },
  {
    title: "Plan your selling location",
    text: "See other sellers' public locations to choose a good spot.",
  },
]

export function AudienceSection() {
  const prefersReducedMotion = useReducedMotion()

  const handleExplore = (event) => {
    event.preventDefault()
    scrollToSection("explore", { reducedMotion: prefersReducedMotion })
  }

  return (
    <section
      id="for-everyone"
      aria-labelledby="for-everyone-heading"
      className="border-t border-border bg-background py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Built for both sides of the market"
          title={
            <span id="for-everyone-heading">
              One map.{" "}
              <span className="text-gradient-accent">Two ways to win.</span>
            </span>
          }
          description="Buyers get fresh local food without the guesswork. Sellers get a simple way to be seen by the neighbourhood."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Buyer panel */}
          <Reveal className="h-full lg:col-span-5">
            <article className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card p-6 shadow-card sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -left-20 size-64 rounded-full bg-primary/10 blur-3xl"
              />
              <div className="relative">
                <span
                  className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15"
                  aria-hidden="true"
                >
                  <ShoppingBasket className="size-[22px]" />
                </span>
                <p className="mt-6 text-[11px] font-semibold tracking-[0.16em] text-primary uppercase">
                  For buyers
                </p>
                <h3 className="mt-2 font-heading text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-[1.75rem]">
                  Fresh produce, minus the guesswork.
                </h3>

                <ul className="mt-7 space-y-5">
                  {buyerPoints.map((point) => (
                    <li key={point.title} className="flex items-start gap-3.5">
                      <span
                        className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"
                        aria-hidden="true"
                      >
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      <div>
                        <p className="text-[15px] font-semibold text-foreground">
                          {point.title}
                        </p>
                        <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                          {point.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mt-auto pt-8">
                <Button
                  asChild
                  variant="outline"
                  className="rounded-full"
                >
                  <a href="#explore" onClick={handleExplore}>
                    Explore the demo map
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </article>
          </Reveal>

          {/* Seller panel: contrasting primary surface */}
          <Reveal className="h-full lg:col-span-7" delay={0.08}>
            <article
              id="sellers"
              className="relative flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[1.75rem] bg-primary p-6 text-primary-foreground shadow-glow sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-28 -right-24 size-80 rounded-full bg-primary-foreground/10 blur-3xl"
              />
              <Store
                className="pointer-events-none absolute -right-8 -bottom-10 size-64 text-primary-foreground/6 sm:size-72"
                strokeWidth={1}
                aria-hidden="true"
              />

              <div className="relative">
                <span
                  className="grid size-12 place-items-center rounded-2xl bg-primary-foreground/12 text-primary-foreground ring-1 ring-primary-foreground/20"
                  aria-hidden="true"
                >
                  <Store className="size-[22px]" />
                </span>
                <p className="mt-6 text-[11px] font-semibold tracking-[0.16em] text-primary-foreground/80 uppercase">
                  For sellers
                </p>
                <h3 className="mt-2 font-heading text-2xl font-semibold tracking-[-0.025em] text-primary-foreground sm:text-[1.75rem]">
                  Let nearby customers find you.
                </h3>
                <p className="mt-3 max-w-lg text-[15px] leading-[1.7] text-primary-foreground/85">
                  Your selling spot can change from morning to evening.
                  VendorMap gives you one place to tell customers where you
                  are now.
                </p>

                <ul className="mt-7 grid gap-x-6 gap-y-5 sm:grid-cols-2">
                  {sellerPoints.map((point) => (
                    <li key={point.title} className="flex items-start gap-3.5">
                      <span
                        className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary-foreground text-primary"
                        aria-hidden="true"
                      >
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      <div>
                        <p className="text-[15px] font-semibold text-primary-foreground">
                          {point.title}
                        </p>
                        <p className="mt-0.5 text-sm leading-relaxed text-primary-foreground/85">
                          {point.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 pt-8">
                <Button
                  type="button"
                  onClick={() => notifyComingSoon("Seller registration")}
                  className="border-background bg-background text-foreground shadow-float hover:bg-background/90"
                >
                  Register as a seller
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Button>
                <p className="max-w-xs text-xs leading-relaxed text-primary-foreground/85">
                  Seller accounts arrive in a later phase. Nothing is collected
                  today.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
