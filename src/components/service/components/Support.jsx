import { ChevronDown } from 'lucide-react'
import { faqs } from '../data/content.js'

export default function Support() {
  return (
    <section id="support" className="section wrap support">
      <h2>Questions before you start</h2>
      <div>
        {faqs.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary>{f.q}<ChevronDown size={20} aria-hidden="true" /></summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
