import { ArrowRight, Check, Crown } from 'lucide-react'
import { plans, rupees } from '../data/content.js'

export default function Plans({ onChoose }) {
  return (
    <section id="plans" className="section section--mint">
      <div className="wrap">
        <h2 className="title">Subscription plans</h2>
        <div className="plans">
          {plans.map((p) => (
            <article key={p.id} className={p.popular ? 'plan plan--popular' : 'plan'}>
              {p.popular && <p className="plan__badge"><Crown size={15} aria-hidden="true" />Most popular</p>}
              <h3>{p.name}</h3>
              <p className="plan__price"><strong>{rupees(p.price)}</strong>/month</p>
              <p className="plan__fee">{p.commission}% commission</p>
              <ul>
                {p.features.map((f) => (
                  <li key={f}><Check size={18} aria-hidden="true" />{f}</li>
                ))}
              </ul>
              <button className="btn" onClick={() => onChoose(p.id)} aria-label={`Get started with ${p.name}`}>
                Get started <ArrowRight size={17} aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
