import { toast } from "sonner"

/**
 * Show a clear "coming soon" message for features that are not part of
 * this frontend phase (sign in, seller registration, etc.).
 */
export function notifyComingSoon(feature, description) {
  toast(`${feature} is coming soon`, {
    description:
      description ??
      "This homepage is a frontend preview. Accounts and seller tools arrive in a later phase.",
    duration: 4500,
  })
}

/** Scroll smoothly to a section id, respecting reduced-motion preferences. */
export function scrollToSection(id, { reducedMotion = false, block = "start" } = {}) {
  const target = document.getElementById(id)
  if (!target) return
  target.scrollIntoView({
    behavior: reducedMotion ? "auto" : "smooth",
    block,
  })
}
