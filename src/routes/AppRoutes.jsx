import { Route, Routes } from 'react-router'
import Layout from '@/components/layout/Layout'
import { PATHS } from '@/constants/navigation'
import About from '@/pages/About/About'
import Contact from '@/pages/Contact/Contact'
import Home from '@/pages/Home/Home'
import NotFound from '@/pages/NotFound/NotFound'
import OdooErp from '@/pages/OdooErp/OdooErp'
import Products from '@/pages/Products/Products'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path={PATHS.home} element={<Home />} />
        <Route path={PATHS.about} element={<About />} />
        <Route path={PATHS.contact} element={<Contact />} />
        <Route path={PATHS.products} element={<Products />} />
        <Route path={PATHS.odooErp} element={<OdooErp />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
