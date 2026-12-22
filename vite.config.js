import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { profile } from './src/data/profile.js'

/* Writes SEO tags, robots.txt and sitemap.xml using the real site address.
   Vercel, Netlify and Cloudflare Pages supply it; elsewhere set VITE_SITE_URL. */
function seo(site) {
  const routes = ['/', '/publications', '/archive', '/cv']
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    honorificPrefix: 'Dr.',
    honorificSuffix: profile.qualifications.join(', '),
    jobTitle: profile.designation,
    email: `mailto:${profile.email}`,
    description: profile.description,
    worksFor: { '@type': 'CollegeOrUniversity', name: profile.institution, address: { '@type': 'PostalAddress', addressLocality: profile.city, addressRegion: 'Tamil Nadu', addressCountry: 'IN' } },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Manonmaniam Sundaranar University' },
      { '@type': 'CollegeOrUniversity', name: 'G. Venkataswamy Naidu College' },
    ],
    knowsAbout: ['Commerce', 'Artificial Intelligence in Education', 'Statistical Analysis', 'Research Methodology', 'Outcome-Based Education'],
    ...(site && { url: site, image: `${site}/portrait-original.png` }),
  }
  return {
    name: 'portfolio-seo',
    transformIndexHtml: () => [
      { tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(schema), injectTo: 'head' },
      ...(site
        ? [
            { tag: 'link', attrs: { rel: 'canonical', href: site }, injectTo: 'head' },
            { tag: 'meta', attrs: { property: 'og:url', content: site }, injectTo: 'head' },
            { tag: 'meta', attrs: { property: 'og:image', content: `${site}/og-image.jpg` }, injectTo: 'head' },
          ]
        : []),
    ],
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ''}` })
      if (!site) return this.warn('No site address known, so sitemap.xml was skipped. Set VITE_SITE_URL (see README).')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((r) => `  <url><loc>${site}${r}</loc></url>`).join('\n')}\n</urlset>\n`,
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = { ...process.env, ...loadEnv(mode, process.cwd(), '') }
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
  const site = (env.VITE_SITE_URL || vercel || (env.NETLIFY && env.URL) || env.CF_PAGES_URL || '').replace(/\/$/, '')
  return {
    base: env.VITE_BASE || '/',
    plugins: [react(), seo(site)],
    build: { chunkSizeWarningLimit: 1100 },
  }
})
