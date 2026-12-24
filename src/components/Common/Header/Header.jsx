import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import logo from "../../../assets/meevano-logo.png";
import "./Header.scss";

const links = [
  { label: "Business", href: "/business" },
  { label: "Information", href: "/information" },
  { label: "Legal", href: "/legal-policies" },
  { label: "Services", href: "/services" },
  { label: "Trust", href: "/trust" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const closeOnOutsideClick = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) setMenuOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, []);

  return (
    <header className="site-header" ref={headerRef}>
      <NavLink className="site-header__brand" to="/" aria-label="Meevano home">
        <img src={logo} alt="Meevano" />
      </NavLink>

      <button
        className="site-header__menu"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <nav
        id="primary-navigation"
        className={menuOpen ? "site-header__nav is-open" : "site-header__nav"}
        aria-label="Primary navigation"
      >
        {links.map((link) => (
          <NavLink
            to={link.href}
            key={link.label}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Header;