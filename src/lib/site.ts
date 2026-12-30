import { getCollection, type CollectionEntry } from 'astro:content'
export const contactEmail = 'sosamarcelo92@gmail.com'
export const locales = ['es', 'en'] as const
export type Lang = (typeof locales)[number]
export const routes = {
  es: {
    home: '',
    about: 'sobre-mi',
    projects: 'proyectos',
    blog: 'blog',
    contact: 'contacto',
    missing: '404',
  },
  en: {
    home: '',
    about: 'about',
    projects: 'projects',
    blog: 'blog',
    contact: 'contact',
    missing: '404',
  },
}
export type Section = keyof typeof routes.es
export const labels = {
  es: {
    home: 'Inicio',
    about: 'Sobre mí',
    projects: 'Proyectos',
    blog: 'Blog',
    contact: 'Contacto',
    missing: 'Página no encontrada',
  },
  en: {
    home: 'Home',
    about: 'About',
    projects: 'Projects',
    blog: 'Blog',
    contact: 'Contact',
    missing: 'Page not found',
  },
}
export const descriptions = {
  es: {
    home: 'Soy Marcelo Sosa, ingeniero de software en Asunción. Creo productos digitales y escribo sobre lo que aprendo.',
    about:
      'Mi trayectoria entre el comercio electrónico, las fintech, la enseñanza y el desarrollo de productos.',
    projects:
      'Dos problemas cotidianos que me llevaron a construir una aplicación y a diseñar una forma de organizar mi trabajo.',
    blog: 'Notas sobre ingeniería de software, productos propios y las decisiones que tomo mientras los construyo.',
    contact:
      'Si querés hablar de una oportunidad laboral, colaborar o hacerme una pregunta sobre un proyecto, escribime por correo o por LinkedIn.',
    missing: 'Revisá la dirección o volvé al inicio para seguir explorando.',
  },
  en: {
    home: 'I’m Marcelo Sosa, a software engineer in Asunción. I build digital products and write about what I learn.',
    about: 'My experience in e-commerce, fintech, teaching and building software products.',
    projects:
      'Two everyday problems that led me to build an app and design a way to organize my work.',
    blog: 'Notes on software engineering, personal projects and the decisions I make while building them.',
    contact:
      'For work opportunities, collaborations or questions about a project, send me an email or message me on LinkedIn.',
    missing: 'Check the address or go back to the homepage.',
  },
}
export const other = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es')
export const url = (lang: Lang, section: Section) =>
  '/' + lang + '/' + (section === 'home' ? '' : routes[lang][section] + '/')
export type Entry = CollectionEntry<'blog'> | CollectionEntry<'projects'>
export const href = (entry: Entry) =>
  url(entry.data.lang, entry.collection) + entry.id.split('/').slice(1).join('/') + '/'
export const production = process.env.VERCEL_ENV === 'production' || process.env.RELEASE === 'true'
export async function loadEntries() {
  const entries: Entry[] = [...(await getCollection('blog')), ...(await getCollection('projects'))]
  const ids = new Set<string>()
  for (const e of entries) {
    const id = [e.collection, e.data.lang, e.data.key].join('/')
    if (ids.has(id) || !e.id.startsWith(e.data.lang + '/'))
      throw Error('Check translation key or language: ' + e.id)
    ids.add(id)
  }
  return entries
    .filter((e) => !e.data.draft || !production)
    .sort(
      (a, b) =>
        a.data.order - b.data.order ||
        (b.collection === 'blog' ? (b.data.date?.valueOf() ?? 0) : 0) -
          (a.collection === 'blog' ? (a.data.date?.valueOf() ?? 0) : 0),
    )
}
export function localize(entries: Entry[], lang: Lang) {
  return entries.filter(
    (e) =>
      e.data.lang === lang ||
      !entries.some(
        (x) => x.collection === e.collection && x.data.key === e.data.key && x.data.lang === lang,
      ),
  )
}
export function minutes(e: Entry) {
  const prose = (e.body ?? '').replace(
    /<pre[\s\S]*?<\/pre>|\x60\x60\x60[\s\S]*?\x60\x60\x60|^import .*|<[^>]*>/gm,
    ' ',
  )
  return Math.max(1, Math.ceil(prose.trim().split(/\s+/).length / 200))
}
