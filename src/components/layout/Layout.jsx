import { useEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router'
import Seo from '@/components/Seo'
import { scrollToPlace } from '@/hooks/useSmoothScroll'
import Footer from './Footer'
import Header from './Header'
import preloadHeroes from './preloadHeroes'

export default function Layout() {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()
  const lastPath = useRef(null)

  /* After the first page is complete */
  useEffect(() => {
    let timer
    const later = () => {
      timer = setTimeout(preloadHeroes, 800)
    }
    if (document.readyState === 'complete') later()
    else window.addEventListener('load', later, { once: true })
    return () => {
      window.removeEventListener('load', later)
      clearTimeout(timer)
    }
  }, [])

  /* A link opens the new page at its top, or at the section named in the link.
     Going back keeps the position the browser remembers. */
  useEffect(() => {
    const samePage = lastPath.current === pathname
    lastPath.current = pathname
    const place = hash && document.getElementById(hash.slice(1))
    if (place) scrollToPlace(place, samePage)
    else if (!hash && navigationType !== 'POP') scrollToPlace(0, samePage)
  }, [pathname, hash, key, navigationType])

  return (
    <>
      <Seo />
      <Header />
      <main className="page-container">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
