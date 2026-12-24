import { useState } from 'react'
import { allServices } from '../data/services.js'

const ENDPOINT = import.meta.env.VITE_ENQUIRY_URL

const asText = ({ name, email, services, message }) =>
  [`Name: ${name}`, `Email: ${email}`, `Services: ${services.join(', ') || 'Not chosen yet'}`, message && `\n${message}`]
    .filter(Boolean)
    .join('\n')

export default function Enquiry({ plan }) {
  const { chosen, draft, toggle, setDraft, reset } = plan
  const [status, setStatus] = useState('idle') // idle | sending | sent | ready | error
  const [copied, setCopied] = useState(false)

  const enquiry = {
    ...draft,
    services: allServices.filter((s) => chosen.includes(s.id)).map((s) => s.name),
  }

  async function submit(e) {
    e.preventDefault()
    setCopied(false)
    if (!ENDPOINT) return setStatus('ready') // nothing to send to yet: show the text to copy
    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(enquiry),
      })
      if (!res.ok) throw new Error(res.status)
      reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(asText(enquiry))
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const bind = (key) => ({
    id: `enquiry-${key}`,
    name: key,
    value: draft[key],
    onChange: (e) => setDraft({ [key]: e.target.value }),
  })

  return (
    <section id="start" className="section section--mint">
      <form className="wrap enquiry" onSubmit={submit}>
        <div>
          <h2>Build your plan</h2>
          <p>Choose what you need. You can change it later.</p>
          <fieldset>
            <legend className="sr-only">Services in your plan</legend>
            {allServices.map((s) => (
              <label key={s.id} className="chip">
                <input type="checkbox" checked={chosen.includes(s.id)} onChange={() => toggle(s.id)} />
                <span>{s.name}</span>
              </label>
            ))}
          </fieldset>
        </div>
        <div className="enquiry__fields">
          <label htmlFor="enquiry-name">Your name</label>
          <input {...bind('name')} autoComplete="name" required />
          <label htmlFor="enquiry-email">Email</label>
          <input {...bind('email')} type="email" autoComplete="email" placeholder="you@example.com" required />
          <label htmlFor="enquiry-message">What are you building? (optional)</label>
          <textarea {...bind('message')} rows="4" />
          <button className="btn btn--solid" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : ENDPOINT ? 'Send enquiry' : 'Prepare enquiry'}
          </button>
          <div role="status">
            {status === 'sent' && <p className="note">Enquiry sent. We’ll reply to your email.</p>}
            {status === 'error' && (
              <p className="note">The enquiry didn’t go through. Check your connection and send it again.</p>
            )}
            {status === 'ready' && (
              <div className="note">
                <p>Your enquiry is ready. Copy it and send it to us.</p>
                <pre>{asText(enquiry)}</pre>
                <button type="button" className="text-btn" onClick={copy}>{copied ? 'Copied' : 'Copy enquiry'}</button>
              </div>
            )}
          </div>
        </div>
      </form>
    </section>
  )
}
