import { PAGES, SHARE_IMAGE, SITE } from './src/constants/seo.js'

const safe = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const fill = (html, path) =>
  html
    .replaceAll('%TITLE%', safe(PAGES[path].title))
    .replaceAll('%DESCRIPTION%', safe(PAGES[path].description))
    .replaceAll('%URL%', SITE + path)
    .replaceAll('%IMAGE%', SHARE_IMAGE)

/* Google and link previews (WhatsApp, Facebook) read the head of a page without running the website.
   So the build writes one html file per page, in dist/pages, with its own title and description;
   public/.htaccess hands them out. Also writes sitemap.xml and robots.txt. */
export default function seoFiles() {
  let build = false
  return {
    name: 'seo-files',
    configResolved(config) {
      build = config.command === 'build'
    },
    transformIndexHtml(html) {
      return build ? html : fill(html, '/')
    },
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const index = bundle['index.html']
        const template = index.source
        index.source = fill(template, '/')
        const add = (fileName, source) => this.emitFile({ type: 'asset', fileName, source })
        const paths = Object.keys(PAGES)
        paths.filter((path) => path !== '/').forEach((path) => add(`pages${path}.html`, fill(template, path)))
        const places = paths.map((path) => `  <url><loc>${SITE}${path}</loc></url>`).join('\n')
        add(
          'sitemap.xml',
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${places}\n</urlset>\n`,
        )
        add('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
      },
    },
  }
}
