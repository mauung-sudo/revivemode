import { useEffect } from 'react'

// Per-page search and sharing tags: <title>, meta description, canonical link,
// Open Graph / Twitter preview tags, robots and optional JSON-LD. Google runs
// the app's JavaScript, so tags set here are what it indexes. The site's
// public address comes from VITE_SITE_URL (web/.env.production).

export const SITE_NAME = 'Revive Mode'
export const SITE_URL = ((import.meta.env.VITE_SITE_URL as string | undefined) || window.location.origin).replace(/\/+$/, '')
export const DEFAULT_DESCRIPTION = 'Play retro and homebrew games right in your browser: NES, SNES, Genesis, Game Boy, PlayStation and arcade. No downloads, no setup.'
const DEFAULT_IMAGE = '/assets/home/og-image.jpg'

export interface PageMeta {
  /** Page name; " · Revive Mode" is added. Omit on the home page. */
  title?: string
  description?: string
  /** Canonical path, e.g. /games/tetris. Defaults to the current path. */
  path?: string
  /** Preview image (site path or full URL). */
  image?: string
  /** Keep this page out of search results (private or empty pages). */
  noindex?: boolean
  /** Structured data for rich results (schema.org JSON-LD). */
  jsonLd?: Record<string, unknown>
}

const abs = (p: string) => (/^https?:\/\//.test(p) ? p : `${SITE_URL}${p.startsWith('/') ? '' : '/'}${p}`)

function setTag(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector)
  if (!el) {
    el = create()
    el.dataset.seo = ''
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}
function metaTag(key: 'name' | 'property', name: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${key}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(key, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function applyPageMeta(m: PageMeta) {
  const title = m.title ? `${m.title} · ${SITE_NAME}` : `${SITE_NAME}: play retro games in your browser`
  const description = (m.description || DEFAULT_DESCRIPTION).replace(/\s+/g, ' ').trim().slice(0, 300)
  const url = abs(m.path ?? window.location.pathname)
  const image = abs(m.image || DEFAULT_IMAGE)

  document.title = title
  metaTag('name', 'description', description)
  metaTag('name', 'robots', m.noindex ? 'noindex, follow' : 'index, follow')
  setTag('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), 'href', url)

  metaTag('property', 'og:site_name', SITE_NAME)
  metaTag('property', 'og:type', m.jsonLd ? 'video.other' : 'website')
  metaTag('property', 'og:title', title)
  metaTag('property', 'og:description', description)
  metaTag('property', 'og:url', url)
  metaTag('property', 'og:image', image)
  metaTag('name', 'twitter:card', 'summary_large_image')
  metaTag('name', 'twitter:title', title)
  metaTag('name', 'twitter:description', description)
  metaTag('name', 'twitter:image', image)

  document.head.querySelector('script[data-seo-jsonld]')?.remove()
  if (m.jsonLd) {
    const s = document.createElement('script')
    s.type = 'application/ld+json'
    s.dataset.seoJsonld = ''
    s.textContent = JSON.stringify({ '@context': 'https://schema.org', ...m.jsonLd })
    document.head.appendChild(s)
  }
}

/** Set this page's search and sharing tags while it is shown. */
export function usePageMeta(m: PageMeta) {
  const key = JSON.stringify(m)
  useEffect(() => {
    applyPageMeta(JSON.parse(key) as PageMeta)
  }, [key])
}

/** Full URL for a site path (for structured data). */
export const absoluteUrl = abs
