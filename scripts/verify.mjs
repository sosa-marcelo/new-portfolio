import { readFileSync, existsSync, readdirSync } from 'node:fs'
import assert from 'node:assert/strict'
const files = readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html'))
for (const f of [
  'es/index.html',
  'en/index.html',
  '404.html',
  'sitemap.xml',
  'robots.txt',
  'es/rss.xml',
  'en/rss.xml',
])
  assert(existsSync('dist/' + f), f)
for (const f of files) {
  const html = readFileSync('dist/' + f, 'utf8')
  assert.equal(html.match(/<h1\b/g)?.length, 1, f)
  for (const marker of [
    'rel="canonical"',
    'name="description"',
    'application/ld+json',
    'property="og:image"',
  ])
    assert(html.includes(marker), f + ' missing ' + marker)
  for (const [, path] of html.matchAll(/(?:href|src)="(\/[^"?#]*)/g)) {
    const target = decodeURI(path)
    assert(
      existsSync('dist' + target + (target.endsWith('/') ? 'index.html' : '')),
      f + ' broken link ' + path,
    )
  }
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g))
    assert(html.includes('id="' + decodeURI(id) + '"'), f + ' broken anchor ' + id)
}
console.log('Verified metadata, links and anchors on ' + files.length + ' pages.')
