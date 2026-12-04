import { defineConfig } from 'astro/config'

// Sitio público de Weddinvites (estático, español e inglés). Mientras se rediseña vive en new.weddinvites.com
// (rama `rediseno` del proyecto `web` en Vercel); weddinvites.com sigue con el sitio anterior.
export default defineConfig({
  site: process.env.SITIO_URL ?? 'https://new.weddinvites.com',
  // Las URLs del sitio anterior se redirigen con 301 en vercel.json
})
