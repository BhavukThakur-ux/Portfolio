import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Hosted environments (Figma Make / code layers) start `npm run dev` and expect
// the app on the port given in $PORT. Locally, fall back to Vite's 5173.
const port = Number(process.env.PORT) || 5173
const strictPort = Boolean(process.env.PORT)

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Listen on all interfaces: reachable from a phone on your Wi-Fi and
    // from Figma's preview proxy
    host: true,
    port,
    strictPort,
    // Allow requests through Figma's preview proxy hostname
    allowedHosts: true,
  },
  preview: {
    host: true,
    port,
    strictPort,
    allowedHosts: true,
  },
})
