import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import mdx from '@astrojs/mdx'
import tailwindcss from '@tailwindcss/vite'
const host =
  process.env.VERCEL_ENV === 'preview'
    ? process.env.VERCEL_URL
    : process.env.VERCEL_PROJECT_PRODUCTION_URL
export default defineConfig({
  site: process.env.SITE_URL || (host ? 'https://' + host : 'http://localhost:4321'),
  output: 'static',
  trailingSlash: 'always',
  integrations: [react(), mdx()],
  vite: { plugins: [tailwindcss()] },
  markdown: { syntaxHighlight: false },
})
