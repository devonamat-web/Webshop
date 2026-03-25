import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5200,
    proxy: {
      '/api': {
        target: 'http://localhost:5037',
        changeOrigin: true,
        configure: (proxy) => {
          proxy.on('proxyRes', (proxyRes) => {
            // Forward Set-Cookie headers so auth cookies work cross-port
            const cookies = proxyRes.headers['set-cookie']
            if (cookies) proxyRes.headers['set-cookie'] = cookies.map(c => c.replace(/; secure/gi, ''))
          })
        }
      },
    },
  },
})
