import { production } from '../lib/site'
import type { APIRoute } from 'astro'
export const GET: APIRoute = ({ site }) =>
  new Response(
    'User-agent: *\n' +
      (production ? 'Allow: /\nSitemap: ' + new URL('/sitemap.xml', site) + '\n' : 'Disallow: /\n'),
  )
