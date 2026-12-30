import rss from '@astrojs/rss'
import type { APIRoute } from 'astro'
import { loadEntries, locales, href, descriptions, type Lang } from '../../lib/site'
export const getStaticPaths = () => locales.map((lang) => ({ params: { lang } }))
export const GET: APIRoute = async ({ site, params }) => {
  const lang = params.lang as Lang
  const items = (await loadEntries()).flatMap((e) =>
    e.collection === 'blog' && e.data.lang === lang && !e.data.draft
      ? [
          {
            link: href(e),
            title: e.data.title,
            description: e.data.description,
            pubDate: e.data.date,
          },
        ]
      : [],
  )
  return rss({
    site: site!,
    title: 'Marcelo Sosa · Blog',
    description: descriptions[lang].blog,
    items,
    customData: '<language>' + lang + '</language>',
  })
}
