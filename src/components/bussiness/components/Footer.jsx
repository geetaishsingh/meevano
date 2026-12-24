import Logo from './Logo.jsx'
import { Link } from 'react-router-dom'
import { nav } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__in">
        <Logo />
        <nav aria-label="Footer">
          {nav.map((n) => (
            <Link key={n.label} to={n.href}>{n.label}</Link>
          ))}
        </nav>
        <small>© {new Date().getFullYear()} GoWithUs</small>
      </div>
    </footer>
  )
}
