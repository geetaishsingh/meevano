import Logo from './Logo.jsx'
import { nav } from '../data/content.js'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__in">
        <Logo />
        <nav aria-label="Footer">
          {nav.map((n) => (
            <Link key={n.href} to={n.href}>{n.label}</Link>
          ))}
        </nav>
        <small>© {new Date().getFullYear()} GoWithUs</small>
      </div>
    </footer>
  )
}
