import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { plans, rupees } from '../data/content.js'

const ENDPOINT = import.meta.env.VITE_JOIN_URL
const KEY = 'gowithus-join'
const empty = { name: '', email: '', brand: '' }

// The draft is kept for this browser tab, so closing the form or reloading loses nothing
const readDraft = () => {
  try {
    return { ...empty, ...JSON.parse(sessionStorage.getItem(KEY)) }
  } catch {
    return empty
  }
}

export default function JoinDialog({ plan, onPlan, onClose }) {
  const ref = useRef(null)
  const [draft, setDraft] = useState(readDraft)
  const [status, setStatus] = useState('idle') // idle | sending | sent | ready | error
  const [copied, setCopied] = useState(false)
  const isOpen = plan !== null

  useEffect(() => {
    if (isOpen) {
      ref.current.showModal()
    } else if (ref.current.open) ref.current.close()
  }, [isOpen])

  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, JSON.stringify(draft))
    } catch {
      /* storage is optional */
    }
  }, [draft])

  const chosen = plans.find((p) => p.id === plan) ?? plans[0]
  const text = [
    `Name: ${draft.name}`,
    `Email: ${draft.email}`,
    `Brand: ${draft.brand}`,
    `Plan: ${chosen.name}, ${rupees(chosen.price)}/month, ${chosen.commission}% commission`,
  ].join('\n')

  async function submit(e) {
    e.preventDefault()
    setCopied(false)
    if (!ENDPOINT) return setStatus('ready') // nothing to send to yet: show the text to copy
    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...draft, plan: chosen.id }),
      })
      if (!res.ok) throw new Error(res.status)
      setDraft(empty)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const bind = (key) => ({
    id: `join-${key}`,
    name: key,
    value: draft[key],
    required: true,
    onChange: (e) => {
      setDraft({ ...draft, [key]: e.target.value })
      setStatus('idle')
    },
  })

  return (
    <dialog
      ref={ref}
      className="join"
      aria-labelledby="join-title"
      onClose={() => {
        setStatus('idle')
        onClose()
      }}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <form onSubmit={submit}>
        <button type="button" className="join__close" onClick={onClose} aria-label="Close"><X size={20} /></button>
        <h2 id="join-title">Join GoWithUs</h2>
        <fieldset>
          <legend>Your plan</legend>
          {plans.map((p) => (
            <label key={p.id} className="option">
              <input
                type="radio"
                name="plan"
                checked={p.id === chosen.id}
                onChange={() => {
                  onPlan(p.id)
                  setStatus('idle')
                }}
              />
              <span><strong>{p.name}</strong>{rupees(p.price)}/month<small>{p.commission}% commission</small></span>
            </label>
          ))}
        </fieldset>
        <label htmlFor="join-name">Your name</label>
        <input {...bind('name')} autoComplete="name" />
        <label htmlFor="join-email">Email</label>
        <input {...bind('email')} type="email" autoComplete="email" placeholder="you@example.com" />
        <label htmlFor="join-brand">Brand or creator name</label>
        <input {...bind('brand')} autoComplete="organization" />
        <button className="btn btn--solid" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : ENDPOINT ? 'Send join request' : 'Prepare join request'}
        </button>
        <div role="status">
          {status === 'sent' && <p className="note">Request sent. We’ll reply to your email.</p>}
          {status === 'error' && (
            <p className="note">The request didn’t go through. Check your connection and send it again.</p>
          )}
          {status === 'ready' && (
            <div className="note">
              <p>Your request is ready. Copy it and send it to us.</p>
              <pre>{text}</pre>
              <button type="button" className="text-btn" onClick={copy}>{copied ? 'Copied' : 'Copy request'}</button>
            </div>
          )}
        </div>
      </form>
    </dialog>
  )
}
