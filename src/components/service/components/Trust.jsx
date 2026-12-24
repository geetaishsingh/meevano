import { trust } from '../data/content.js'

export default function Trust() {
  return (
    <section id="trust" className="trust wrap" aria-label="Why choose GoWithUs">
      {trust.map(({ icon: Icon, title, text }) => (
        <div key={title}>
          <span className="icon"><Icon size={21} strokeWidth={1.8} aria-hidden="true" /></span>
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
        </div>
      ))}
    </section>
  )
}
