import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { GAMES, GENRES, PLATFORMS } from './src/data/games.ts'

// Cross-origin isolation enables SharedArrayBuffer for threaded emulator cores.
// Keep in sync with public/_headers (production on Cloudflare Pages).
const isolationHeaders = {
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Embedder-Policy': 'credentialless',
}

// Search engine files. Set VITE_SITE_URL (and, for Google Search Console's
// URL-prefix check, VITE_GSC_VERIFICATION) in web/.env.production.
//  * robots.txt  : lets crawlers in, keeps private pages out, points at the sitemap
//  * sitemap.xml : every public page (home, sections, platforms, genres, games)
//  * index.html  : verification tag and full-URL preview tags for link sharing
function seoFiles(siteUrl: string, verification: string): Plugin {
  const site = siteUrl.replace(/\/+$/, '')
  const today = new Date().toISOString().slice(0, 10)
  const pages: { path: string; priority: string; changefreq: string }[] = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    ...['discussions', 'challenges', 'creations'].map((s) => ({ path: `/community/${s}`, priority: '0.6', changefreq: 'daily' })),
    ...PLATFORMS.map((p) => ({ path: `/platform/${p.slug}`, priority: '0.7', changefreq: 'weekly' })),
    ...GENRES.map((g) => ({ path: `/genre/${g.name.toLowerCase()}`, priority: '0.6', changefreq: 'weekly' })),
    ...GAMES.map((g) => ({ path: `/games/${g.id}`, priority: g.file ? '0.9' : '0.8', changefreq: 'monthly' })),
  ]
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
  return {
    name: 'revivemode-seo',
    transformIndexHtml(html) {
      const tags: string[] = []
      if (verification) tags.push(`<meta name="google-site-verification" content="${esc(verification)}" />`)
      if (site) {
        tags.push(
          `<link rel="canonical" href="${site}/" />`,
          `<meta property="og:url" content="${site}/" />`,
          `<meta property="og:image" content="${site}/assets/home/og-image.jpg" />`,
          `<meta name="twitter:image" content="${site}/assets/home/og-image.jpg" />`,
        )
      }
      return tags.length ? html.replace('</head>', `    ${tags.join('\n    ')}\n  </head>`) : html
    },
    generateBundle() {
      const robots = [
        'User-agent: *',
        'Allow: /',
        'Disallow: /profile',
        'Disallow: /search',
        'Disallow: /library',
        'Disallow: /*/new$',
        'Disallow: /player.html',
        '',
        ...(site ? [`Sitemap: ${site}/sitemap.xml`] : []),
        '',
      ].join('\n')
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
      if (!site) {
        this.warn('VITE_SITE_URL is not set: skipping sitemap.xml (set it in web/.env.production).')
        return
      }
      const urls = pages
        .map((p) => `  <url>\n    <loc>${esc(site + p.path)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>\n  </url>`)
        .join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return {
    plugins: [react(), tailwindcss(), seoFiles(env.VITE_SITE_URL ?? '', env.VITE_GSC_VERIFICATION ?? '')],
    server: { headers: isolationHeaders },
    preview: { headers: isolationHeaders },
  }
})
