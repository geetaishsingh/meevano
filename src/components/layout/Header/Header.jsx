import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import MeevanoLogo from "../../ui/MeevanoLogo/MeevanoLogo";
import MagneticWrap from "../../motion/MagneticWrap";
import "./Header.scss";

const AuthModal = lazy(() => import("../../ui/AuthModal/AuthModal"));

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
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      <header
        className={`site-header${scrolled ? " is-scrolled" : ""}`}
        ref={headerRef}
      >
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
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href ||
                    (link.href === "/legal-policies" && pathname === "/legal");

              return (
                <NavLink
                  to={link.href}
                  end={link.href === "/"}
                  key={link.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="header-active-pill"
                      className="site-header__active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="site-header__nav-label">{link.label}</span>
                </NavLink>
              );
            })}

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
            <MagneticWrap strength={0.2}>
              <button
                type="button"
                className="btn site-header__cta"
                onClick={openJoin}
              >
                <span>Join Meevano</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </MagneticWrap>
          </div>

          <button
            className="site-header__menu"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "open"}
                initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                transition={{ duration: 0.16 }}
                style={{ display: "grid", placeItems: "center" }}
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </header>

      {authOpen && (
        <Suspense fallback={null}>
          <AuthModal
            open={authOpen}
            onClose={() => setAuthOpen(false)}
          />
        </Suspense>
      )}
    </>
  );
}
