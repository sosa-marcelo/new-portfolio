import { useState } from 'react'
type Post = {
  title: string
  description: string
  category: string
  lang: string
  url: string
  minutes: number
  draft: boolean
  date?: string
}
export default function Posts({
  posts,
  lang,
  search = false,
}: {
  posts: Post[]
  lang: string
  search?: boolean
}) {
  const [query, setQuery] = useState('')
  const normalize = (s: string) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
  const rows = posts.filter((p) =>
    normalize([p.title, p.description, p.category].join(' ')).includes(normalize(query.trim())),
  )
  const en = lang === 'en',
    Heading = search ? 'h2' : 'h3',
    label = en ? 'Search by title or topic' : 'Buscar por título o tema'
  if (!posts.length)
    return <p>{en ? 'No articles published yet.' : 'Todavía no hay artículos publicados.'}</p>
  return (
    <>
      {search && (
        <>
          <label className="search gl-label">
            <input
              className="gl-field"
              id="search"
              type="search"
              aria-label={label}
              placeholder={label}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <p id="count" className="sub" aria-live="polite">
            {query && (en ? 'Results' : 'Resultados') + ' · ' + rows.length}
          </p>
        </>
      )}
      <div>
        {rows.map((p) => (
          <a key={p.url} className="post" href={p.url} hrefLang={p.lang}>
            <div className="meta">
              <span>{p.category}</span>
              <small>
                {p.draft ? (en ? 'Sample article' : 'Texto de muestra') : p.date}
                {p.lang !== lang && ' · ' + p.lang.toUpperCase()}
              </small>
              <time dateTime={'PT' + p.minutes + 'M'}>
                {p.minutes}
                {en ? ' min read' : ' min de lectura'}
              </time>
            </div>
            <div lang={p.lang}>
              <Heading>{p.title}</Heading>
              <p>{p.description}</p>
            </div>
          </a>
        ))}
      </div>
      {!rows.length && (
        <div id="empty">
          <h2>{en ? 'No results' : 'Sin resultados'}</h2>
          <button className="inline" id="clear" onClick={() => setQuery('')}>
            {en ? 'Show all' : 'Mostrar todos'}
          </button>
        </div>
      )}
    </>
  )
}
