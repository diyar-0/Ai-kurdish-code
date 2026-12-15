import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { apiMiddleware } from './server/api.js'

// /api لەناو هەمان سێرڤەری Vite کار دەکات، کلیلەکان لە .env دەخوێنرێنەوە
const api = () => ({
  name: 'akc-api',
  configureServer: (s) => { s.middlewares.use('/api', apiMiddleware) },
  configurePreviewServer: (s) => { s.middlewares.use('/api', apiMiddleware) },
})

export default defineConfig({
  plugins: [react(), tailwindcss(), api()],
})
