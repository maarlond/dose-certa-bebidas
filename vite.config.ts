import { createServer, defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { mapsUrl, siteConfig } from './src/config/site'

const { brandName, address, businessHours } = siteConfig
// A URL pública é a mesma em produção e nas prévias de branches.
const publicUrl = loadEnv('production', '.', 'VITE_SITE_URL').VITE_SITE_URL?.trim() || siteConfig.url
if (!/^https:\/\/[a-z0-9.-]+\/?$/i.test(publicUrl)) {
  throw new Error('VITE_SITE_URL deve conter o domínio público com https:// e sem caminho.')
}
const url = publicUrl.replace(/\/?$/, '/')
const image = url + 'images/grafite-panoramico.webp'
const business = {
  '@type': 'LiquorStore',
  '@id': url + '#loja',
  name: brandName,
  url,
  image,
  logo: url + 'images/logo.webp',
  sameAs: [siteConfig.instagram.url],
  hasMap: mapsUrl,
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${address.street} - ${address.neighborhood}`,
    addressLocality: address.city,
    addressRegion: address.state,
    postalCode: address.postalCode,
    addressCountry: 'BR',
  },
  areaServed: { '@type': 'City', name: address.city },
  openingHoursSpecification: businessHours.published ? {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: businessHours.opens,
    closes: businessHours.closes,
  } : undefined,
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    business,
    {
      '@type': 'WebSite',
      name: brandName,
      alternateName: 'Dose Certa',
      url,
      publisher: { '@id': business['@id'] },
    },
  ],
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'seo-local',
      transformIndexHtml() {
        return [
          { tag: 'link', attrs: { rel: 'canonical', href: url } },
          { tag: 'meta', attrs: { property: 'og:url', content: url } },
          { tag: 'meta', attrs: { property: 'og:image', content: image } },
          {
            tag: 'script',
            injectTo: 'head',
            attrs: { type: 'application/ld+json' },
            children: JSON.stringify(structuredData).replaceAll('<', '\\u003c'),
          },
        ]
      },
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'robots.txt',
          source: `User-agent: *\nAllow: /\nSitemap: ${url}sitemap.xml\n`,
        })
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${url}</loc></url>
</urlset>\n`,
        })
      },
    },
    {
      name: 'html-inicial',
      apply: 'build',
      async transformIndexHtml(html) {
        // Reutiliza o React no build, sem precisar de um servidor em produção.
        const server = await createServer({
          configFile: false,
          appType: 'custom',
          server: { middlewareMode: true, hmr: false, watch: null },
          optimizeDeps: { noDiscovery: true },
          esbuild: { jsx: 'automatic' },
        })
        try {
          const { default: Root } = await server.ssrLoadModule('/src/Root.tsx')
          const markup = renderToString(createElement(Root))
          return html.replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`)
        } finally {
          await server.close()
        }
      },
    },
  ],
})
