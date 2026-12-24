import { useState } from 'react'
import {
  Link,
  Outlet,
  RouterProvider,
  ScrollRestoration,
  createBrowserRouter,
} from 'react-router-dom'
import BusinessModel from './components/bussiness/BusinessModel.jsx'
import Header from './components/Service/components/Header.jsx'
import Hero from './components/Service/components/Hero.jsx'
import Services from './components/Service/components/Services.jsx'
import ServiceDialog from './components/Service/components/ServiceDialog.jsx'
import Model from './components/Service/components/Model.jsx'
import TrustSection from './components/Service/components/Trust.jsx'
import Support from './components/Service/components/Support.jsx'
import Enquiry from './components/Service/components/Enquiry.jsx'
import PlanBar from './components/Service/components/PlanBar.jsx'
import Footer from './components/Service/components/Footer.jsx'
import { usePlan } from './components/Service/hooks/usePlan.js'
import TrustPage from './components/Trust/Trust.jsx'

const router = createBrowserRouter([
  {
    element: <RouteLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'services', element: <ServicesPage /> },
      { path: 'model', element: <ModelPage /> },
      { path: 'trust', element: <TrustPageLayout /> },
      { path: 'support', element: <SupportPage /> },
      { path: 'start', element: <StartPage /> },
      { path: 'business-model', element: <BusinessModel /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default function Router() {
  return <RouterProvider router={router} />
}

function RouteLayout() {
  return (
    <>
      <Outlet />
      <ScrollRestoration />
    </>
  )
}

function SiteLayout({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  )
}

function HomePage() {
  const plan = usePlan()
  const [openService, setOpenService] = useState(null)

  return (
    <>
      <a className="skip" href="#services">Skip to services</a>
      <SiteLayout>
        <main id="top">
          <Hero />
          <TrustSection />
          <Services
            chosen={plan.chosen}
            onToggle={plan.toggle}
            onOpen={setOpenService}
          />
          <Model />
          <Support />
          <Enquiry plan={plan} />
        </main>
        <PlanBar count={plan.chosen.length} />
        <ServiceDialog
          service={openService}
          chosen={!!openService && plan.chosen.includes(openService.id)}
          onToggle={plan.toggle}
          onClose={() => setOpenService(null)}
        />
      </SiteLayout>
    </>
  )
}

function ServicesPage() {
  const plan = usePlan()
  const [openService, setOpenService] = useState(null)

  return (
    <>
      <a className="skip" href="#services">Skip to services</a>
      <SiteLayout>
        <main id="top">
          <Hero />
          <TrustSection />
          <Services
            chosen={plan.chosen}
            onToggle={plan.toggle}
            onOpen={setOpenService}
          />
          <Model />
        </main>
        <PlanBar count={plan.chosen.length} />
        <ServiceDialog
          service={openService}
          chosen={!!openService && plan.chosen.includes(openService.id)}
          onToggle={plan.toggle}
          onClose={() => setOpenService(null)}
        />
      </SiteLayout>
    </>
  )
}

function ModelPage() {
  return (
    <SiteLayout>
      <main><Model /></main>
    </SiteLayout>
  )
}

function SupportPage() {
  return (
    <SiteLayout>
      <main><Support /></main>
    </SiteLayout>
  )
}

function StartPage() {
  const plan = usePlan()

  return (
    <SiteLayout>
      <main><Enquiry plan={plan} /></main>
    </SiteLayout>
  )
}

function TrustPageLayout() {
  return (
    <SiteLayout>
      <TrustPage />
    </SiteLayout>
  )
}

function NotFound() {
  return (
    <SiteLayout>
      <main className="wrap" style={{ minHeight: '70vh', display: 'grid', placeContent: 'center', textAlign: 'center' }}>
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link className="btn btn--solid" to="/">Back to home</Link>
      </main>
    </SiteLayout>
  )
}
