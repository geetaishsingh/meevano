import { CircleCheck } from 'lucide-react'
import gift from '../assets/images/gift.webp'
import { benefits, earnings } from '../data/content.js'

export default function Earnings() {
  return (
    <section className="section wrap earnings">
      <div>
        <h2>Two ways GoWithUs earns</h2>
        <div className="earnings__cards">
          {earnings.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card">
              <span className="icon"><Icon size={24} strokeWidth={1.7} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="gets">
        <h2>What creators get</h2>
        <ul>
          {benefits.map((b) => (
            <li key={b}><CircleCheck size={21} aria-hidden="true" />{b}</li>
          ))}
        </ul>
        <img src={gift} alt="" loading="lazy" />
      </div>
    </section>
  )
}
