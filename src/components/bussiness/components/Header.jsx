import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { nav } from '../data/content.js'

export default function Header({ onJoin }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="header">
      <div className="header__in wrap">
        <Logo />
        <button className="header__menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="nav" className={open ? 'nav nav--open' : 'nav'} aria-label="Main" onClick={() => setOpen(false)}>
          {nav.map((n) => (
            <Link key={n.label} to={n.href} aria-current={n.current ? 'page' : undefined}>{n.label}</Link>
          ))}
          <button className="btn btn--solid" onClick={onJoin}>
            Join GoWithUs <ArrowRight size={17} aria-hidden="true" />
          </button>
        </nav>
      </div>
    </header>
  )
}
