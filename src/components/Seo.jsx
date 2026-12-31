import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router'
import { PAGES, SITE } from '@/constants/seo'

const NOT_FOUND = { title: 'Page not found | Wayvee', description: '' }

/* Keeps the title and the description in the head right when the visitor goes to another page.
   The tags themselves are in index.html. */
export default function Seo() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    const path = pathname.replace(/(.)\/+$/, '$1')
    const page = PAGES[path]
    const { title, description } = page ?? NOT_FOUND
    const set = (selector, attribute, value) => document.head.querySelector(selector)?.setAttribute(attribute, value)
    document.title = title
    set('meta[name="description"]', 'content', description)
    set('meta[property="og:title"]', 'content', title)
    set('meta[property="og:description"]', 'content', description)
    set('meta[property="og:url"]', 'content', SITE + path)
    set('link[rel="canonical"]', 'href', SITE + path)
    set('meta[name="robots"]', 'content', page ? 'index, follow' : 'noindex')
  }, [pathname])

  return null
}
