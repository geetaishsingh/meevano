import { ArrowRight } from 'lucide-react'
import { steps } from '../data/content.js'

export default function Steps() {
  return (
    <section id="how" className="section section--mint">
      <div className="wrap">
        <h2 className="title">How GoWithUs works</h2>
        <ol className="steps">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <span className="icon"><Icon size={24} strokeWidth={1.7} aria-hidden="true" /></span>
              <h3>{i + 1}. {title}</h3>
              <p>{text}</p>
              {i < steps.length - 1 && (
                <span className="steps__next"><ArrowRight size={16} aria-hidden="true" /></span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
