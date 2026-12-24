import { journey } from '../data/content.js'

export default function Journey() {
  return (
    <section id="payments" className="section wrap">
      <h2 className="title">Payment journey</h2>
      <ol className="journey">
        {journey.map(({ icon: Icon, title }, i) => (
          <li key={title}>
            <span className="icon"><Icon size={24} strokeWidth={1.7} aria-hidden="true" /></span>
            <div>
              <span className="journey__step">Step {i + 1}</span>
              <h3>{title}</h3>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
