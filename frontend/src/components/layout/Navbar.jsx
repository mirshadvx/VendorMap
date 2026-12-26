import { useEffect, useRef, useState } from "react"
import { Menu, X } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Logo } from "@/components/layout/Logo"
import { ThemeToggle } from "@/components/shared/ThemeToggle"
import { notifyComingSoon, scrollToSection } from "@/lib/notify"
import { cn } from "@/lib/utils"

const navLinks = [
  { label: "Explore", id: "explore" },
  { label: "How it works", id: "how-it-works" },
  { label: "For sellers", id: "sellers" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const prefersReducedMotion = useReducedMotion()
  const pendingAction = useRef(null)

  // Highlight the nav link for the section crossing the middle of the screen.
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean)
    if (sections.length === 0 || !("IntersectionObserver" in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const goTo = (event, id) => {
    event.preventDefault()
    scrollToSection(id, { reducedMotion: prefersReducedMotion })
  }

  const goToFromSheet = (event, id) => {
    event.preventDefault()
    pendingAction.current = { type: "section", id }
    setOpen(false)
  }

  const handleSignIn = () => notifyComingSoon("Sign in")
  const handleSignInFromSheet = () => {
    pendingAction.current = { type: "signin" }
    setOpen(false)
  }

  // Runs after the sheet has closed and released the page scroll lock.
  const handleSheetClosed = () => {
    const action = pendingAction.current
    pendingAction.current = null
    if (!action) return

    window.setTimeout(() => {
      if (action.type === "section") {
        scrollToSection(action.id, {
          reducedMotion: prefersReducedMotion,
        })
      } else if (action.type === "signin") {
        handleSignIn()
      }
    }, 80)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Logo onClick={() => setOpen(false)} />

        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(event) => goTo(event, link.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative inline-flex h-11 items-center rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 -z-10 rounded-full border border-border bg-card shadow-soft"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 36 }
                        }
                        aria-hidden="true"
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <ThemeToggle />
          <Button
            type="button"
            variant="ghost"
            onClick={handleSignIn}
            className="hidden h-11 rounded-full px-4 text-muted-foreground lg:inline-flex"
          >
            Sign in
          </Button>
          <Button asChild className="hidden h-11 rounded-full px-5 md:inline-flex">
            <a
              href="#get-started"
              onClick={(event) => goTo(event, "get-started")}
            >
              Get started
            </a>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Open navigation menu"
                className="size-11 rounded-full border border-border bg-card/70 text-foreground shadow-soft hover:border-border-strong lg:hidden"
              >
                <Menu className="size-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              showCloseButton={false}
              onCloseAutoFocus={handleSheetClosed}
              className="w-[88vw] max-w-sm gap-0 border-l border-border bg-card p-0 text-card-foreground shadow-float"
            >
              <SheetHeader className="flex-row items-center justify-between border-b border-border p-4">
                <SheetTitle className="font-heading text-base font-semibold text-foreground">
                  <Logo asLink={false} onClick={() => setOpen(false)} />
                </SheetTitle>
                <SheetDescription className="sr-only">
                  VendorMap site navigation and account actions.
                </SheetDescription>
                <SheetClose asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Close navigation menu"
                    className="size-11 rounded-full text-foreground hover:bg-muted"
                  >
                    <X className="size-5" aria-hidden="true" />
                  </Button>
                </SheetClose>
              </SheetHeader>

              <nav aria-label="Mobile navigation" className="flex-1 p-4">
                <ul className="flex flex-col gap-1.5">
                  {navLinks.map((link) => (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={(event) => goToFromSheet(event, link.id)}
                        className="flex min-h-12 items-center justify-between rounded-2xl border border-transparent px-4 text-base font-medium text-ink-soft transition-colors hover:border-border hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 px-2 text-xs leading-relaxed text-muted-foreground">
                  Use the sun and moon button at the top to switch between light
                  and dark.
                </p>
              </nav>

              <div className="flex flex-col gap-2.5 border-t border-border p-4">
                <Button asChild className="h-12 w-full rounded-full text-base">
                  <a
                    href="#get-started"
                    onClick={(event) => goToFromSheet(event, "get-started")}
                  >
                    Get started
                  </a>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleSignInFromSheet}
                  className="h-12 w-full rounded-full text-base"
                >
                  Sign in
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
