import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Layers,
  Palette,
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import LazyImage from "../LazyImage/LazyImage";
import SmartLink from "../SmartLink/SmartLink";
import "./CapabilityShowcase.scss";

const capabilities = [
  {
    id: "websites",
    title: "Website Studio",
    subtitle: "Custom Sites & Portfolios",
    description:
      "Personal websites, creator hubs, and business storefronts crafted for instant desktop and mobile impact.",
    image: "/images/studio-site.jpg",
    tone: "indigo",
    icon: Globe,
    href: "/services#website-development",
  },
  {
    id: "branding",
    title: "Brand & Identity",
    subtitle: "Visual Systems & Story",
    description:
      "Distinctive color systems, typography, and profile positioning that make your name unforgettable.",
    image: "/images/brand-identity.jpg",
    tone: "royal",
    icon: Palette,
    href: "/services#branding-growth",
  },
  {
    id: "commerce",
    title: "E-Commerce",
    subtitle: "Storefronts & Payments",
    description:
      "High-converting product showcases, checkout flows, and integrated payment gateways ready to sell.",
    image: "/images/ecommerce.jpg",
    tone: "azure",
    icon: ShoppingBag,
    href: "/services#website-development",
  },
  {
    id: "seo",
    title: "SEO & Growth",
    subtitle: "Search & Analytics",
    description:
      "Technical SEO, Core Web Vitals speed, and live analytics built for steady organic discovery.",
    image: "/images/seo-analysis.jpg",
    tone: "cyan",
    icon: TrendingUp,
    href: "/services#branding-growth",
  },
  {
    id: "crm",
    title: "CRM & Booking",
    subtitle: "Leads & Scheduling",
    description:
      "Capture leads, automate appointment booking, and sync newsletters directly from your site.",
    image: "/images/mobile-crm.jpg",
    tone: "teal",
    icon: Users,
    href: "/services#business-engagement",
  },
  {
    id: "managed",
    title: "Managed Cloud",
    subtitle: "Hosting & 24/7 Security",
    description:
      "Domains, SSL, daily backups, and proactive monitoring—all handled by our team.",
    image: "/images/fully-managed-services.jpg",
    tone: "emerald",
    icon: ShieldCheck,
    href: "/services#website-management",
  },
];

export default function CapabilityShowcase() {
  const [activeId, setActiveId] = useState("websites");
  const [loadedIds, setLoadedIds] = useState(() => new Set(["websites"]));

  const activatePanel = (id) => {
    setActiveId(id);
    setLoadedIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  return (
    <section className="capability-showcase" aria-labelledby="showcase-heading" data-reveal-up>
      <div className="capability-showcase__inner">
        <div className="capability-showcase__header">
          <div>
            <h2 id="showcase-heading">Six specialized digital practices.</h2>
            <p>All governed under one studio, built to scale with you.</p>
          </div>
          <SmartLink className="capability-showcase__all" to="/services">
            <span>View all services</span>
            <ArrowRight size={15} aria-hidden="true" />
          </SmartLink>
        </div>

        <div className="capability-accordion" role="tablist" aria-label="Digital practices" data-stagger-grid>
          {capabilities.map((item) => {
            const Icon = item.icon;
            const isActive = item.id === activeId;

            return (
              <div
                key={item.id}
                className={`capability-panel tone-${item.tone}${isActive ? " is-active" : ""}`}
                onMouseEnter={() => activatePanel(item.id)}
                data-stagger-item
              >
                {/* Expanded View */}
                <div
                  className="capability-panel__expanded"
                  role="tabpanel"
                  aria-label={item.title}
                  aria-hidden={!isActive}
                >
                  {(isActive || loadedIds.has(item.id)) && (
                    <LazyImage
                      src={item.image}
                      alt={item.title}
                      priority={isActive}
                      wrapperClassName="capability-panel__img"
                    />
                  )}
                  <div className="capability-panel__scrim" aria-hidden="true" />

                  <motion.div
                    className="capability-panel__content"
                    animate={
                      isActive
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0.4, y: 8 }
                    }
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <motion.span
                      className="capability-panel__icon"
                      aria-hidden="true"
                      animate={isActive ? { scale: 1, rotate: 0 } : { scale: 0.85, rotate: -8 }}
                      transition={{ type: "spring", stiffness: 320, damping: 22 }}
                    >
                      <Icon size={20} />
                    </motion.span>
                    <div className="capability-panel__text">
                      <span className="capability-panel__sub">{item.subtitle}</span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                      <SmartLink
                        className="capability-panel__cta"
                        to={item.href}
                        tabIndex={isActive ? 0 : -1}
                      >
                        <span>Explore {item.title}</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </SmartLink>
                    </div>
                  </motion.div>
                </div>

                {/* Collapsed Spine Tab */}
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  tabIndex={isActive ? -1 : 0}
                  className="capability-panel__spine"
                  onClick={() => activatePanel(item.id)}
                  onFocus={() => activatePanel(item.id)}
                >
                  <span className="capability-panel__spine-icon" aria-hidden="true">
                    <Layers size={15} />
                  </span>
                  <span className="capability-panel__spine-label">{item.title}</span>
                  <span className="capability-panel__spine-arrow" aria-hidden="true">
                    <ArrowRight size={14} />
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
