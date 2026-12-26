import { useCallback, useEffect, useMemo, useState } from "react"
import { ThemeContext } from "@/features/theme/themeContext"
import {
  THEME_STORAGE_KEY,
  applyTheme,
  getInitialTheme,
  persistTheme,
} from "@/features/theme/theme"

/**
 * Owns the light/dark theme. Light is the default for a first visit.
 * An explicit choice is saved in localStorage and survives reloads.
 */
export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(getInitialTheme)

  const setTheme = useCallback((nextTheme) => {
    const resolved = nextTheme === "dark" ? "dark" : "light"
    applyTheme(resolved)
    persistTheme(resolved)
    setThemeState(resolved)
  }, [])

  // Keep several open tabs of the app in sync.
  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key !== THEME_STORAGE_KEY) return
      if (event.newValue !== "light" && event.newValue !== "dark") return
      applyTheme(event.newValue)
      setThemeState(event.newValue)
    }

    window.addEventListener("storage", handleStorage)
    return () => window.removeEventListener("storage", handleStorage)
  }, [])

  const value = useMemo(
    () => ({
      theme,
      isDark: theme === "dark",
      setTheme,
    }),
    [theme, setTheme],
  )

  return <ThemeContext value={value}>{children}</ThemeContext>
}
