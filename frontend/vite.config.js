import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('leaflet')) return 'map'
          if (id.includes('/motion/') || id.includes('motion-dom') || id.includes('motion-utils') || id.includes('framer-motion')) return 'motion'
          if (id.includes('radix-ui') || id.includes('lucide-react')) return 'radix-ui'
          if (id.includes('react-router') || id.includes('sonner')) return 'app-vendor'
          if (id.includes('/react/') || id.includes('react-dom') || id.includes('scheduler')) return 'react-vendor'
          return undefined
        },
      },
    },
  },
})
