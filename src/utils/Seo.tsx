import { useEffect } from 'react'
import { canonical, siteConfig } from '../config/siteConfig'

interface SeoProps {
  title: string
  description: string
  path: string
  image?: string
  type?: 'website' | 'article'
  noindex?: boolean
  jsonLd?: object | object[]
  /** use the title verbatim (homepage) */
  rawTitle?: boolean
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/** Per-page head management: title, description, canonical, Open Graph, JSON-LD. */
export default function Seo({ title, description, path, image, type = 'website', noindex, jsonLd, rawTitle }: SeoProps) {
  useEffect(() => {
    const fullTitle = rawTitle ? title : `${title} | ${siteConfig.name}`
    const url = canonical(path)
    const img = `${siteConfig.url}${image ?? siteConfig.ogImage}`
    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', img)
    setMeta('property', 'og:site_name', siteConfig.name)
    setMeta('property', 'og:locale', siteConfig.locale)
    setMeta('name', 'twitter:card', 'summary_large_image')
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = url

    document.head.querySelectorAll('script[data-seo-ld]').forEach((n) => n.remove())
    if (jsonLd) {
      const s = document.createElement('script')
      s.type = 'application/ld+json'
      s.setAttribute('data-seo-ld', '')
      s.text = JSON.stringify(jsonLd)
      document.head.appendChild(s)
    }
    return () => document.head.querySelectorAll('script[data-seo-ld]').forEach((n) => n.remove())
  }, [title, description, path, image, type, noindex, jsonLd, rawTitle])
  return null
}
