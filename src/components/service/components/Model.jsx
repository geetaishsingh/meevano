import art from '../assets/images/pills.webp'
import { steps } from '../data/content.js'

export default function Model() {
  return (
    <section id="model" className="section wrap model">
      <div className="model__art">
        <img src={art} alt="Six stacked layers, from dark to light, with the GoWithUs mark on top" loading="lazy" />
      </div>
      <div>
        <h2>One plan, built layer by layer</h2>
        <ol>
          {steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
