import Logo from './Logo.jsx'
import { nav } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__in">
        <Logo />
        <nav aria-label="Footer">
          {nav.map((n) => (
            <a key={n.label} href={n.href}>{n.label}</a>
          ))}
        </nav>
        <small>© {new Date().getFullYear()} GoWithUs</small>
      </div>
    </footer>
  )
}
