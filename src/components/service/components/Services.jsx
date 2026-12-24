import { useState } from 'react'
import { LayoutGrid } from 'lucide-react'
import ServiceCard from './ServiceCard.jsx'
import { allServices, groups } from '../data/services.js'

const filters = [{ id: 'all', title: 'All', services: allServices }, ...groups]

export default function Services({ chosen, onToggle, onOpen }) {
  const [active, setActive] = useState('all')
  const { services } = filters.find((f) => f.id === active)

  return (
    <section id="services" className="section section--mint">
      <div className="wrap">
      <div className="head">
        <div>
          <p className="eyebrow"><LayoutGrid size={16} aria-hidden="true" />What we do</p>
          <h2>Everything your website needs</h2>
          <p>Choose one or combine several. Open a card to see what’s included.</p>
        </div>
        <div className="filter" role="group" aria-label="Filter services">
          {filters.map((f) => (
            <button key={f.id} aria-pressed={active === f.id} onClick={() => setActive(f.id)}>
              {f.title}
            </button>
          ))}
        </div>
      </div>
      <div className="grid">
        {services.map((s) => (
          <ServiceCard key={s.id} service={s} chosen={chosen.includes(s.id)} onToggle={onToggle} onOpen={onOpen} />
        ))}
      </div>
      </div>
    </section>
  )
}
