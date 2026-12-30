import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { getPage } from './data/routes'
import { renderHead } from './data/metadata'

export { INDEXABLE_PATHS } from './data/routes'
export { renderSitemap, ROBOTS } from './data/metadata'

export function render(pathname: string) {
  return {
    head: renderHead(getPage(pathname)),
    body: renderToString(createElement(App, { pathname })),
  }
}
