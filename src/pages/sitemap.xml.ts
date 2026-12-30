import type { APIRoute } from 'astro'
import { loadEntries, locales, url, href } from '../lib/site'
export const GET: APIRoute = async ({ site }) => {
  const pages = locales.flatMap((lang) =>
    (['home', 'blog', 'about', 'projects', 'contact'] as const).map((k) => url(lang, k)),
  )
  const paths = [...pages, ...(await loadEntries()).filter((e) => !e.data.draft).map(href)]
  const urls = paths
    .map((p) => '<url><loc>' + new URL(p, site).href.replaceAll('&', '&amp;') + '</loc></url>')
    .join('')
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      urls +
      '</urlset>',
    { headers: { 'Content-Type': 'application/xml' } },
  )
}
