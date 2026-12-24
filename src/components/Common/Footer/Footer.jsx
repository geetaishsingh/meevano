import { ArrowUpRight, Globe2, Mail, Play, Users } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../../../assets/meevano-logo.png";
import "./Footer.scss";

const footerGroups = [
  {
    title: "Platform",
    links: [
      { label: "Business", href: "/business" },
      { label: "Services", href: "/services" },
      { label: "Information", href: "/information" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Meevano", href: "/about" },
      { label: "News & updates", href: "/news" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Help Center", href: "/help-center" },
      { label: "FAQs", href: "/faqs" },
      { label: "Trust & Safety", href: "/trust" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Legal policies", href: "/legal-policies" },
      { label: "Privacy policy", href: "/privacy-policy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="site-footer__brand">
          <Link to="/" aria-label="Meevano home">
            <img src={logo} alt="Meevano" />
          </Link>
          <p>
            Create, manage, and grow your digital presence with one connected
            platform built for momentum.
          </p>
          <a className="site-footer__email" href="mailto:hello@meevano.com">
            <Mail size={17} />
            hello@meevano.com
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="site-footer__groups">
          {footerGroups.map((group) => (
            <div className="site-footer__group" key={group.title}>
              <h2>{group.title}</h2>
              {group.links.map((link) => (
                <Link to={link.href} key={link.label}>{link.label}</Link>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="site-footer__social">
        <span>Follow Meevano</span>
        <div>
          <a href="https://instagram.com" aria-label="Instagram"><Globe2 /></a>
          <a href="https://linkedin.com" aria-label="LinkedIn"><Users /></a>
          <a href="https://youtube.com" aria-label="YouTube"><Play /></a>
        </div>
      </div>

      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} Meevano. All rights reserved.</span>
        <p>Built for creators, businesses, and brands.</p>
      </div>
    </footer>
  );
}
