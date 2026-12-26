export const THEME_STORAGE_KEY = "vendormap-theme"

export const THEME_META = {
  light: { canvas: "#F7F7F2" },
  dark: { canvas: "#0A0B09" },
}

/** Read the theme already applied by the inline script in index.html. */
export function getInitialTheme() {
  if (typeof document === "undefined") return "light"
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light"
}

/** Apply a theme to the document and browser UI without storing it. */
export function applyTheme(theme) {
  if (typeof document === "undefined") return
  const resolved = theme === "dark" ? "dark" : "light"
  const root = document.documentElement

  root.dataset.theme = resolved
  root.classList.toggle("dark", resolved === "dark")
  root.style.colorScheme = resolved

  const themeColor = document.querySelector('meta[name="theme-color"]')
  if (themeColor) themeColor.setAttribute("content", THEME_META[resolved].canvas)
}

/** Save the visitor's explicit choice. */
export function persistTheme(theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Storage can be blocked (private mode, strict settings). The theme
    // still works for this visit, it just will not be remembered.
  }
}
