import { useEffect, useState } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import BusinessModel from './components/bussiness/BusinessModel.jsx'
import Header from './components/service/components/Header.jsx'
import Hero from './components/service/components/Hero.jsx'
import Services from './components/service/components/Services.jsx'
import ServiceDialog from './components/service/components/ServiceDialog.jsx'
import Model from './components/service/components/Model.jsx'
import Trust from './components/service/components/Trust.jsx'
import Support from './components/service/components/Support.jsx'
import Enquiry from './components/service/components/Enquiry.jsx'
import PlanBar from './components/service/components/PlanBar.jsx'
import Footer from './components/service/components/Footer.jsx'
import { usePlan } from './components/service/hooks/usePlan.js'

export default function Router() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

function AppRoutes() {
  const plan = usePlan()
  const [open, setOpen] = useState(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const sectionIds = {
      '/': 'top',
      '/services': 'services',
      '/model': 'model',
      '/trust': 'trust',
      '/support': 'support',
      '/start': 'start',
      '/business-model': 'top',
    }
    const id = sectionIds[pathname]
    if (id) {
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    }
  }, [pathname])

  return (
    <Routes>
      <Route path="/" element={<HomePage plan={plan} open={open} setOpen={setOpen} />} />
      <Route path="/services" element={<HomePage plan={plan} open={open} setOpen={setOpen} />} />
      <Route path="/model" element={<HomePage plan={plan} open={open} setOpen={setOpen} />} />
      <Route path="/trust" element={<HomePage plan={plan} open={open} setOpen={setOpen} />} />
      <Route path="/support" element={<HomePage plan={plan} open={open} setOpen={setOpen} />} />
      <Route path="/start" element={<HomePage plan={plan} open={open} setOpen={setOpen} />} />
      <Route path="/business-model" element={<BusinessModel />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

function HomePage({ plan, open, setOpen }) {
  return (
    <>
      <Link className="skip" to="/services">Skip to services</Link>
      <Header />
      <main id="top">
        <Hero />
        <Trust />
        <Services chosen={plan.chosen} onToggle={plan.toggle} onOpen={setOpen} />
        <Model />
        <Support />
        <Enquiry plan={plan} />
      </main>
      <Footer />
      <PlanBar count={plan.chosen.length} />
      <ServiceDialog
        service={open}
        chosen={!!open && plan.chosen.includes(open.id)}
        onToggle={plan.toggle}
        onClose={() => setOpen(null)}
      />
    </>
  )
}

function NotFound() {
  return (
    <main className="wrap" style={{ minHeight: '70vh', display: 'grid', placeContent: 'center', textAlign: 'center' }}>
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className="btn btn--solid" to="/">Back to home</Link>
    </main>
  )
}
