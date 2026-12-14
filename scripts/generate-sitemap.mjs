// Generates public/sitemap.xml and public/robots.txt from siteConfig + data slugs.
// Run automatically before build (npm run build). Reads source text so no TS tooling is needed.
import { readFileSync, writeFileSync } from 'node:fs'

const read = (p) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8')
const url = /url:\s*'([^']+)'/.exec(read('config/siteConfig.ts'))[1].replace(/\/$/, '')
const slugs = (file) => [...read(file).matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1])

// courses: only confirmed (offered: true) are indexable
const cfg = read('config/siteConfig.ts')
const offered = [...cfg.matchAll(/'([a-z-]+)':\s*\{\s*offered:\s*true/g)].map((m) => m[1])
const confirmedLocations = [...read('data/locations.ts').matchAll(/slug:\s*'([^']+)'[^}]*confirmed:\s*true/g)].map((m) => m[1])

const paths = [
  '/', '/about', '/courses', '/areas-covered', '/instructors', '/success-stories', '/gallery', '/blog', '/faq', '/contact',
  '/resources/show-me-tell-me', '/resources/theory-test', '/resources/driving-test-preparation', '/resources/fast-track-test-information',
  '/privacy-policy', '/terms-and-conditions',
  ...offered.map((s) => `/courses/${s}`),
  ...confirmedLocations.map((s) => `/areas-covered/${s}`),
  ...slugs('data/blogs.ts').map((s) => `/blog/${s}`),
]
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${url}${p === '/' ? '' : p}</loc></url>`).join('\n')}\n</urlset>\n`
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml)
writeFileSync(new URL('../public/robots.txt', import.meta.url), `User-agent: *\nAllow: /\n\nSitemap: ${url}/sitemap.xml\n`)
console.log(`sitemap.xml: ${paths.length} URLs for ${url}`)
