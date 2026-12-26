import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import { Toaster } from "sonner"
import { ThemeProvider } from "@/features/theme/ThemeProvider"
import { useTheme } from "@/hooks/useTheme"
import HomePage from "@/pages/HomePage"

function AppToaster() {
  const { theme } = useTheme()

  return (
    <Toaster
      position="bottom-right"
      theme={theme}
      toastOptions={{
        classNames: {
          toast: "vm-toast",
        },
        style: {
          background: "var(--surface-raised)",
          border: "1px solid var(--border-strong)",
          color: "var(--ink)",
          borderRadius: "16px",
          fontFamily:
            "'Inter Variable', ui-sans-serif, system-ui, sans-serif",
        },
      }}
    />
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <AppToaster />
      </BrowserRouter>
    </ThemeProvider>
  )
}
