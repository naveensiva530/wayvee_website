import { Navigate, Route, Routes } from 'react-router'
import Layout from '@/components/layout/Layout'
import { PATHS } from '@/constants/navigation'
import About from '@/pages/About/About'
import Contact from '@/pages/Contact/Contact'
import DigitalMarketing from '@/pages/DigitalMarketing/DigitalMarketing'
import Home from '@/pages/Home/Home'
import Hrms from '@/pages/Hrms/Hrms'
import NotFound from '@/pages/NotFound/NotFound'
import OdooErp from '@/pages/OdooErp/OdooErp'
import Privacy from '@/pages/Privacy/Privacy'
import Sap from '@/pages/Sap/Sap'
import Services from '@/pages/Services/Services'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path={PATHS.home} element={<Home />} />
        <Route path={PATHS.about} element={<About />} />
        <Route path={PATHS.contact} element={<Contact />} />
        <Route path={PATHS.services} element={<Services />} />
        {/* The old address of this page */}
        <Route path="/products" element={<Navigate to={PATHS.services} replace />} />
        <Route path={PATHS.odooErp} element={<OdooErp />} />
        <Route path={PATHS.sap} element={<Sap />} />
        <Route path={PATHS.hrms} element={<Hrms />} />
        <Route path={PATHS.digitalMarketing} element={<DigitalMarketing />} />
        <Route path={PATHS.privacy} element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
