import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    strictPort: true // jos 3000 on varattu, virhe eikä hiljaista vaihtoa 3001:een (CORS)
  }
})
