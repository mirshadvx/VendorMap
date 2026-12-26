import { IndianRupee, MapPinned, ShoppingBasket } from "lucide-react"
import { Reveal } from "@/components/shared/Reveal"
import { SectionHeading } from "@/components/shared/SectionHeading"

const steps = [
  {
    number: "01",
    icon: MapPinned,
    title: "Discover nearby vendors",
    text: "Open VendorMap and see street vendors around your area on a clear, simple map. No account is needed to start looking.",
  },
  {
    number: "02",
    icon: IndianRupee,
    title: "Explore products and prices",
    text: "Check what each vendor sells, what it costs and whether they have stock, so you know what to expect before you leave home.",
  },
  {
    number: "03",
    icon: ShoppingBasket,
    title: "Visit the vendor and shop locally",
    text: "Walk to the stall, pick your favourites and pay the vendor directly. VendorMap helps you find them. You buy in person.",
  },
]

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-t border-border bg-background py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title={
            <span id="how-it-works-heading">
              From craving to cart in{" "}
              <span className="text-gradient-accent">three simple steps.</span>
            </span>
          }
          description="VendorMap is designed to stay simple for everyone, including vendors who are new to smartphones."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3 lg:gap-6">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.08} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-border bg-card p-6 shadow-card transition-[border-color,box-shadow,transform] duration-300 ease-smooth hover:-translate-y-1 hover:border-border-strong hover:shadow-float sm:p-7">
                <span
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div className="flex items-start justify-between">
                  <span
                    className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground"
                    aria-hidden="true"
                  >
                    <step.icon className="size-[22px]" />
                  </span>
                  <span
                    className="font-heading text-[2.5rem] leading-none font-semibold tracking-[-0.04em] text-foreground/10"
                    aria-hidden="true"
                  >
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-7 font-heading text-xl font-semibold tracking-[-0.02em] text-foreground">
                  <span className="sr-only">Step {index + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-muted-foreground">
                  {step.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
