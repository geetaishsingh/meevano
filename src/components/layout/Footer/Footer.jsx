import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import MeevanoLogo from "../../ui/MeevanoLogo/MeevanoLogo";
import SmartLink from "../../ui/SmartLink/SmartLink";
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
      { label: "About Meevano", href: "/" },
      { label: "News & updates", href: "/information#updates" },
      { label: "How it works", href: "/#how-it-works" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Help Center", href: "/information#support-options" },
      { label: "Popular topics", href: "/information#popular-heading" },
      { label: "Trust & Safety", href: "/trust" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Legal policies", href: "/legal-policies" },
      { label: "Compliance", href: "/legal-policies#compliance" },
      { label: "Legal support", href: "/legal-policies#legal-contact" },
    ],
  },
];

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM17.73 16.01C17.49 16.69 16.34 17.31 15.81 17.39C15.33 17.46 14.72 17.49 14.05 17.28C13.64 17.15 13.11 16.97 12.44 16.68C9.61 15.46 7.77 12.61 7.63 12.42C7.49 12.23 6.48 10.89 6.48 9.5C6.48 8.11 7.21 7.43 7.47 7.15C7.73 6.87 8.04 6.8 8.23 6.8C8.42 6.8 8.61 6.8 8.78 6.81C8.96 6.82 9.2 6.74 9.43 7.3C9.67 7.88 10.25 9.27 10.32 9.41C10.39 9.55 10.44 9.72 10.34 9.91C10.24 10.1 10.19 10.22 10.05 10.38C9.91 10.55 9.75 10.75 9.63 10.88C9.49 11.02 9.35 11.17 9.51 11.45C9.67 11.73 10.23 12.64 11.06 13.38C12.12 14.33 13.02 14.62 13.3 14.76C13.58 14.9 13.74 14.88 13.91 14.69C14.08 14.5 14.63 13.85 14.82 13.57C15.01 13.29 15.2 13.34 15.46 13.43C15.72 13.53 17.11 14.21 17.4 14.35C17.68 14.49 17.87 14.56 17.94 14.68C18.01 14.8 18.01 15.33 17.73 16.01Z" />
    </svg>
  );
}

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com", icon: LinkedInIcon },
  {
    label: "Instagram",
    href: "https://www.instagram.com/meenavo.in?knvt=MWdscTQ5NWN5dnFjNw%3D%3D&utm_source=qr",
    icon: InstagramIcon,
  },
  { label: "WhatsApp", href: "https://wa.me/918279895778", icon: WhatsAppIcon },
  { label: "Email", href: "mailto:joinmeevano@gmail.com", icon: Mail },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Footer() {
  return (
    <footer className="site-footer">
      <motion.div
        className="site-footer__main"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.08 }}
      >
        <motion.div className="site-footer__brand" variants={itemVariants}>
          <SmartLink to="/" aria-label="Meevano home">
            <MeevanoLogo variant="light" />
          </SmartLink>
          <p>
            Beyond Websites. Complete Digital Management. You focus on your
            business. We take care of your digital world.
          </p>
          <div className="site-footer__contacts">
            <a className="site-footer__contact" href="mailto:joinmeevano@gmail.com">
              <Mail size={16} aria-hidden="true" />
              <span>joinmeevano@gmail.com</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a className="site-footer__contact" href="tel:+918279895778">
              <Phone size={16} aria-hidden="true" />
              <span>+91 8279895778</span>
            </a>
            <div className="site-footer__address">
              <MapPin size={16} aria-hidden="true" />
              <span>Shashila Vihar Second, Bulandshahr 203001, Uttar Pradesh</span>
            </div>
          </div>
        </motion.div>

        <div className="site-footer__groups">
          {footerGroups.map((group) => (
            <motion.div
              className="site-footer__group"
              key={group.title}
              variants={itemVariants}
            >
              <h2>{group.title}</h2>
              {group.links.map((link) => (
                <SmartLink to={link.href} key={link.label}>
                  {link.label}
                </SmartLink>
              ))}
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="site-footer__social"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <span>Connect with Meevano</span>
        <div>
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <motion.span
              key={label}
              whileHover={{ y: -3, scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              style={{ display: "inline-flex" }}
            >
              <SmartLink to={href} aria-label={label} title={label}>
                <Icon size={16} aria-hidden="true" />
              </SmartLink>
            </motion.span>
          ))}
        </div>
      </motion.div>

      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} Meevano. All rights reserved.</span>
        <p>Built for creators, businesses, and brands.</p>
      </div>
    </footer>
  );
}
