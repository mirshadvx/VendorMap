import { Leaf, MapPinned, Users } from "lucide-react"
import { Reveal } from "@/components/shared/Reveal"
import { SectionHeading } from "@/components/shared/SectionHeading"

const principles = [
  {
    icon: MapPinned,
    title: "Local by design",
    text: "Built around real neighbourhood markets and the vendors who work in them.",
  },
  {
    icon: Leaf,
    title: "Fresh and affordable",
    text: "Helps buyers find everyday food at prices that fit their budget.",
  },
  {
    icon: Users,
    title: "Community first",
    text: "Gives independent sellers the same visibility as larger shops.",
  },
]

export function CommunitySection() {
  return (
    <section
      id="community"
      aria-labelledby="community-heading"
      className="border-t border-border bg-background py-20 sm:py-28"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <Reveal className="min-w-0 lg:col-span-6">
          <figure className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rounded-[2.25rem] bg-gradient-to-br from-primary/18 via-transparent to-highlight/15 blur-2xl"
            />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-border-strong bg-card p-2 shadow-float">
              <div className="relative overflow-hidden rounded-[1.25rem]">
                <img
                  src="/images/community.webp"
                  alt="Illustrative image of a street market in Kerala, with vendors selling produce to local customers at golden hour"
                  width="1200"
                  height="675"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/11] w-full object-cover"
                />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[11px] font-medium text-[#F7F7F2] backdrop-blur-md">
                  <MapPinned className="size-3.5 text-leaf-400" aria-hidden="true" />
                  Kozhikode, Kerala
                </span>
              </div>
            </div>
            <figcaption className="mt-4 flex items-start gap-2 px-1 text-xs leading-relaxed text-muted-foreground">
              <span
                className="mt-1.5 size-1 shrink-0 rounded-full bg-ink-faint"
                aria-hidden="true"
              />
              Illustrative image of a local street market in Kerala. It does
              not show real VendorMap listings.
            </figcaption>
          </figure>
        </Reveal>

        <div className="min-w-0 lg:col-span-6">
          <SectionHeading
            eyebrow="Our purpose"
            title={
              <span id="community-heading">
                A better market for the people who{" "}
                <span className="text-gradient-accent">run it.</span>
              </span>
            }
            description="Street vendors are some of the hardest-working small businesses in our cities. They build their day around a spot on the street, yet customers often have no easy way to know where they are or what they bring."
          />

          <Reveal delay={0.05}>
            <p className="mt-5 text-base leading-[1.7] text-ink-soft sm:text-[17px]">
              VendorMap gives independent vendors a simple way to be seen and
              gives buyers an easy way to find affordable, fresh local products
              close to home. When a vendor gains visibility, the whole
              neighbourhood benefits.
            </p>

            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {principles.map((principle) => (
                <li
                  key={principle.title}
                  className="rounded-2xl border border-border bg-card p-4 shadow-soft"
                >
                  <span
                    className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15"
                    aria-hidden="true"
                  >
                    <principle.icon className="size-[18px]" />
                  </span>
                  <h3 className="mt-4 text-sm leading-snug font-semibold text-foreground">
                    {principle.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {principle.text}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
