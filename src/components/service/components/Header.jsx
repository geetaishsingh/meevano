import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { nav } from '../data/content.js'

export default function Header() {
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
            <Link key={n.href} to={n.href}>{n.label}</Link>
          ))}
          <Link className="btn btn--solid" to="/start">Join GoWithUs</Link>
        </nav>
      </div>
    </header>
  )
}
