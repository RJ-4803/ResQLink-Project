import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      react(),
      tailwindcss()
    ],

    server: {
      port: 5173,
      open: true,

      proxy: {
        '/api': {
          target: "resqlink-project-production.up.railway.app",
          changeOrigin: true,
          secure: false
        },

        '/uploads': {
          target: "resqlink-project-production.up.railway.app",
          changeOrigin: true,
          secure: false
        }
      }
    }
  }
})