import { Buffer } from 'node:buffer'
import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
        configure: (proxy) => {
          proxy.on('proxyReq', (proxyReq, req) => {
            console.log(`[proxy:req] ${req.method} ${req.url}`)
          })

          proxy.on('proxyRes', (proxyRes, req) => {
            const chunks = []

            proxyRes.on('data', (chunk) => {
              chunks.push(Buffer.from(chunk))
            })

            proxyRes.on('end', () => {
              const rawBody = Buffer.concat(chunks).toString('utf8')
              const body = (() => {
                try {
                  return JSON.stringify(JSON.parse(rawBody), null, 2)
                } catch {
                  return rawBody
                }
              })()

              console.log(`[proxy:res] ${proxyRes.statusCode} ${req.method} ${req.url}`)
              console.log(body || '[empty body]')
            })
          })
        },
      },
    },
  },
})
