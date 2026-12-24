import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import AuthModal from "../../ui/AuthModal/AuthModal";
import MeevanoLogo from "../../ui/MeevanoLogo/MeevanoLogo";
import "./Header.scss";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Business Model", href: "/business" },
  { label: "Information", href: "/information" },
  { label: "Trust", href: "/trust" },
  { label: "Legal", href: "/legal-policies" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const closeOnOutsideClick = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, []);

  const openJoin = () => {
    setMenuOpen(false);
    setAuthOpen(true);
  };

  return (
    <>
      <header className="site-header" ref={headerRef}>
        <div className="site-header__inner">
          <NavLink
            className="site-header__brand"
            to="/"
            aria-label="Meevano home"
            onClick={() => setMenuOpen(false)}
          >
            <MeevanoLogo variant="dark" />
          </NavLink>

          <nav
            id="primary-navigation"
            className={`site-header__nav${menuOpen ? " is-open" : ""}`}
            aria-label="Primary navigation"
          >
            {navLinks.map((link) => (
              <NavLink
                to={link.href}
                end={link.href === "/"}
                key={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}

            <div className="site-header__mobile-actions">
              <button
                type="button"
                className="btn site-header__cta"
                onClick={openJoin}
              >
                <span>Join Meevano</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </nav>

          <div className="site-header__actions">
            <button
              type="button"
              className="btn site-header__cta"
              onClick={openJoin}
            >
              <span>Join Meevano</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>

          <button
            className="site-header__menu"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
      />
    </>
  );
}
