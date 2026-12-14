import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

// Sitio público de Weddinvites (estático, español e inglés), en weddinvites.com.
// SITIO_URL solo se cambia para entornos de prueba (por ejemplo, una versión de Vercel con PUBLIC_NOINDEX=1).
export default defineConfig({
  site: process.env.SITIO_URL ?? 'https://weddinvites.com',
  // Las URLs del sitio anterior se redirigen con 301 en vercel.json
  // Sin barra final, igual que el canonical y los enlaces internos
  trailingSlash: 'never',
  integrations: [sitemap()],
})
