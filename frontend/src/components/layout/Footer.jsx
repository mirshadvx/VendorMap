import { ArrowUp } from "lucide-react"
import { useReducedMotion } from "motion/react"
import { Logo } from "@/components/layout/Logo"
import { notifyComingSoon, scrollToSection } from "@/lib/notify"

const currentYear = new Date().getFullYear()

const linkGroups = [
  {
    title: "Explore",
    links: [
      { label: "Explore vendors", id: "explore" },
      { label: "Map preview", id: "map-preview" },
      { label: "How it works", id: "how-it-works" },
    ],
  },
  {
    title: "For sellers",
    links: [
      { label: "Why sell with VendorMap", id: "sellers" },
      { label: "For buyers and sellers", id: "for-everyone" },
      { label: "Seller registration", comingSoon: "Seller registration" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Our purpose", id: "community" },
      { label: "FAQ", id: "faq" },
      { label: "Sign in", comingSoon: "Sign in" },
    ],
  },
]

export function Footer() {
  const prefersReducedMotion = useReducedMotion()

  const handleSectionLink = (event, id) => {
    event.preventDefault()
    scrollToSection(id, { reducedMotion: prefersReducedMotion })
  }

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_2fr] lg:gap-20">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-sm leading-relaxed text-ink-soft">
              VendorMap helps people find street vendors selling fresh food and
              local products nearby. It also helps vendors share where they
              are, so more neighbours can find them.
            </p>
            <p className="mt-5 rounded-2xl border border-border bg-background/60 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
              This homepage uses demonstration data for Kozhikode, Kerala. The
              sample vendors shown are not real listings.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-8 sm:grid-cols-3"
          >
            {linkGroups.map((group) => (
              <div key={group.title}>
                <h2 className="text-[11px] font-semibold tracking-[0.16em] text-ink-faint uppercase">
                  {group.title}
                </h2>
                <ul className="mt-4 flex flex-col gap-0.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      {link.comingSoon ? (
                        <button
                          type="button"
                          onClick={() => notifyComingSoon(link.comingSoon)}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-lg py-1.5 text-left text-sm text-ink-soft transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          {link.label}
                          <span className="rounded-full border border-border px-1.5 py-0.5 text-[10px] leading-none font-medium text-ink-faint">
                            Soon
                          </span>
                        </button>
                      ) : (
                        <a
                          href={`#${link.id}`}
                          onClick={(event) =>
                            handleSectionLink(event, link.id)
                          }
                          className="inline-flex min-h-11 items-center rounded-lg py-1.5 text-sm text-ink-soft transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-6 text-xs leading-relaxed text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} VendorMap. All rights reserved.</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <p>
              Map data ©{" "}
              <a
                href="https://www.openstreetmap.org/copyright"
                target="_blank"
                rel="noreferrer"
                className="rounded-sm text-ink-soft underline underline-offset-2 transition-colors hover:text-primary"
              >
                OpenStreetMap contributors
              </a>
              . Tiles are used under the OpenStreetMap tile usage policy.
            </p>
            <a
              href="#top"
              onClick={(event) => handleSectionLink(event, "top")}
              className="inline-flex min-h-11 w-fit shrink-0 items-center gap-1.5 rounded-full border border-border bg-background/60 px-4 text-xs font-medium text-ink-soft transition-colors hover:border-border-strong hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Back to top
              <ArrowUp className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
