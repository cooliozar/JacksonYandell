import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

try {
  const { INDEXABLE_PATHS, ROBOTS, render, renderSitemap } = await import('../dist-ssr/entry-server.js')
  const preview = process.env.VERCEL_ENV === 'preview'
  const template = await readFile('dist/index.html', 'utf8')

  const headMarker = /<!-- site-metadata -->[\s\S]*?<!-- \/site-metadata -->/
  if (!headMarker.test(template) || !template.includes('<div id="root"></div>')) {
    throw new Error('Missing static-render markers in the Vite HTML template')
  }

  async function writePage(pathname, outputFile) {
    const { head, body } = render(pathname)
    const html = template
      .replace(headMarker, () => preview && pathname !== '/404'
        ? head + '\n<meta name="robots" content="noindex, nofollow" />'
        : head)
      .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
    const file = resolve('dist', outputFile)
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, html)
  }

  await Promise.all([
    ...INDEXABLE_PATHS.map((path) => writePage(path, path === '/' ? 'index.html' : `${path.slice(1)}.html`)),
    writePage('/404', '404.html'),
    writeFile('dist/robots.txt', preview ? 'User-agent: *\nDisallow: /\n' : ROBOTS),
    writeFile('dist/sitemap.xml', renderSitemap(INDEXABLE_PATHS)),
  ])
  console.log(`Prerendered ${INDEXABLE_PATHS.length} indexable pages and the 404 page.`)
} finally {
  await rm('dist-ssr', { recursive: true, force: true })
}
