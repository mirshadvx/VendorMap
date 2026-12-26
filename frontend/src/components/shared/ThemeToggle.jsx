import { useRef } from "react"
import { flushSync } from "react-dom"
import { Moon, Sun } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useTheme } from "@/hooks/useTheme"
import { THEME_META } from "@/features/theme/theme"
import { cn } from "@/lib/utils"

const REVEAL_MS = 640
const REVEAL_EASING = "cubic-bezier(0.22, 1, 0.36, 1)"

/** Lightweight circular reveal when View Transitions are not available. */
function playFallbackReveal({ nextTheme, x, y, radius, onDone }) {
  const overlay = document.createElement("div")
  overlay.className = "theme-ripple"
  overlay.setAttribute("aria-hidden", "true")
  overlay.style.left = `${x}px`
  overlay.style.top = `${y}px`
  overlay.style.setProperty("--ripple-size", `${radius * 2}px`)
  overlay.style.backgroundColor = THEME_META[nextTheme].canvas
  document.body.appendChild(overlay)

  const removeOverlay = () => overlay.remove()
  const animation = overlay.animate(
    [
      { clipPath: "circle(0% at 50% 50%)" },
      { clipPath: "circle(50% at 50% 50%)" },
    ],
    { duration: REVEAL_MS, easing: REVEAL_EASING, fill: "both" },
  )

  animation.addEventListener("finish", () => {
    removeOverlay()
    onDone()
  })
  animation.addEventListener("cancel", () => {
    removeOverlay()
    onDone()
  })
}

/**
 * Theme toggle with a circular reveal that grows from the click point.
 * Falls back to an animated overlay and finally to an instant switch.
 */
export function ThemeToggle({ className }) {
  const { theme, isDark, setTheme } = useTheme()
  const prefersReducedMotion = useReducedMotion()
  const isTransitioning = useRef(false)

  const handleToggle = (event) => {
    if (isTransitioning.current) return

    const nextTheme = isDark ? "light" : "dark"
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX || rect.left + rect.width / 2
    const y = event.clientY || rect.top + rect.height / 2
    const radius = Math.ceil(
      Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      ),
    )

    if (prefersReducedMotion) {
      setTheme(nextTheme)
      return
    }

    if (typeof document.startViewTransition !== "function") {
      isTransitioning.current = true
      playFallbackReveal({
        nextTheme,
        x,
        y,
        radius,
        onDone: () => {
          isTransitioning.current = false
        },
      })
      flushSync(() => setTheme(nextTheme))
      return
    }

    const root = document.documentElement
    root.style.setProperty("--theme-x", `${x}px`)
    root.style.setProperty("--theme-y", `${y}px`)
    root.style.setProperty("--theme-r", `${radius}px`)

    isTransitioning.current = true
    let transition
    try {
      transition = document.startViewTransition(() => {
        flushSync(() => setTheme(nextTheme))
      })
    } catch {
      isTransitioning.current = false
      playFallbackReveal({
        nextTheme,
        x,
        y,
        radius,
        onDone: () => {
          isTransitioning.current = false
        },
      })
      flushSync(() => setTheme(nextTheme))
      return
    }

    transition.finished
      .catch(() => {
        // A skipped transition still applies the new theme.
      })
      .finally(() => {
        isTransitioning.current = false
      })
  }

  const label = isDark ? "Switch to light theme" : "Switch to dark theme"

  return (
    <motion.button
      type="button"
      onClick={handleToggle}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
      transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
      aria-label={label}
      title={label}
      className={cn(
        "relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full border border-border bg-card/80 text-foreground shadow-soft backdrop-blur-md transition-colors duration-200 hover:border-border-strong hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={
            prefersReducedMotion
              ? false
              : { rotate: -70, scale: 0.5, opacity: 0 }
          }
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { rotate: 70, scale: 0.5, opacity: 0 }
          }
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="grid place-items-center"
        >
          {isDark ? (
            <Moon className="size-[18px]" strokeWidth={2} aria-hidden="true" />
          ) : (
            <Sun className="size-[18px]" strokeWidth={2} aria-hidden="true" />
          )}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}
