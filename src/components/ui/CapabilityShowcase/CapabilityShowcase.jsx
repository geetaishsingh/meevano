import { useState } from "react";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  CreditCard,
  Globe,
  Layers,
  Palette,
  Search,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import SectionHeading from "../SectionHeading/SectionHeading";
import SmartLink from "../SmartLink/SmartLink";
import "./CapabilityShowcase.scss";

const capabilities = [
  {
    id: "websites",
    label: "Website Studio",
    icon: Globe,
    eyebrow: "Website Development",
    title: "Custom sites built for desktop and mobile",
    description:
      "Launch personal websites, creator hubs, portfolios, business sites, and storefronts with responsive layouts and fast performance.",
    bullets: [
      "Personal, portfolio, creator & business websites",
      "E-commerce storefronts & high-converting landing pages",
      "Blog & content publishing built in",
    ],
    ctaLabel: "Explore website services",
    ctaHref: "/services#website-development",
  },
  {
    id: "branding",
    label: "Brand & Identity",
    icon: Palette,
    eyebrow: "Branding & Growth",
    title: "Cohesive identity across every touchpoint",
    description:
      "Shape a memorable personal or company brand with unified color systems, typography, and structured content management.",
    bullets: [
      "Personal branding & visual identity systems",
      "Consistent profile & social presence",
      "Content management & editorial polish",
    ],
    ctaLabel: "Explore branding services",
    ctaHref: "/services#branding-growth",
  },
  {
    id: "seo",
    label: "SEO & Analytics",
    icon: TrendingUp,
    eyebrow: "Visibility & Performance",
    title: "Turn search intent into measurable growth",
    description:
      "Combine technical SEO, fast page speeds, and clear analytics to understand what drives engagement and conversions.",
    bullets: [
      "On-page SEO & clean semantic structure",
      "Website analytics & conversion optimization",
      "Performance tuning & uptime monitoring",
    ],
    ctaLabel: "Explore growth tools",
    ctaHref: "/services#branding-growth",
  },
  {
    id: "crm",
    label: "CRM & Engagement",
    icon: Users,
    eyebrow: "Business & Engagement",
    title: "Manage leads, bookings, and payments in one flow",
    description:
      "Connect your website directly to lead capture, appointment scheduling, newsletters, and payment gateways.",
    bullets: [
      "Contact & lead pipeline management",
      "Appointment booking & newsletter sync",
      "Payment gateway & e-commerce management",
    ],
    ctaLabel: "Explore business tools",
    ctaHref: "/services#business-engagement",
  },
];

function ShowcaseVisual({ activeId }) {
  if (activeId === "websites") {
    return (
      <div className="showcase-visual is-websites" aria-hidden="true">
        <div className="browser-frame">
          <div className="browser-frame__bar">
            <span className="dots"><i /><i /><i /></span>
            <span className="url">studio.meevano.com</span>
          </div>
          <div className="browser-frame__body">
            <div className="mini-nav">
              <strong>Aria Vance</strong>
              <span>Work · About · Book</span>
            </div>
            <div className="mini-hero">
              <span className="pill">Creative Director</span>
              <h4>Crafting digital stories &amp; brand worlds.</h4>
              <div className="mini-tiles">
                <div className="tile is-teal" />
                <div className="tile is-indigo" />
                <div className="tile is-amber" />
              </div>
            </div>
          </div>
        </div>

        <div className="mobile-frame">
          <div className="mobile-frame__notch" />
          <div className="mobile-frame__screen">
            <span className="pill">Live</span>
            <strong>Mobile Ready</strong>
            <div className="mobile-block" />
            <div className="mobile-block is-short" />
          </div>
        </div>
      </div>
    );
  }

  if (activeId === "branding") {
    return (
      <div className="showcase-visual is-branding" aria-hidden="true">
        <div className="brand-board">
          <div className="brand-board__header">
            <Sparkles size={16} />
            <span>Brand Identity Kit</span>
          </div>
          <div className="brand-swatches">
            <span className="swatch s1" />
            <span className="swatch s2" />
            <span className="swatch s3" />
            <span className="swatch s4" />
          </div>
          <div className="brand-type">
            <strong>Aa</strong>
            <div>
              <span>Display Serif &amp; Geometric Sans</span>
              <small>Consistent hierarchy across web &amp; social</small>
            </div>
          </div>
          <div className="brand-profile">
            <div className="avatar">AV</div>
            <div>
              <strong>@ariavance</strong>
              <span>Verified Creator Profile</span>
            </div>
            <CheckCircle2 size={16} />
          </div>
        </div>
      </div>
    );
  }

  if (activeId === "seo") {
    return (
      <div className="showcase-visual is-seo" aria-hidden="true">
        <div className="seo-panel">
          <div className="seo-search-bar">
            <Search size={15} />
            <span>personal brand &amp; portfolio platform</span>
          </div>
          <div className="seo-metrics">
            <div>
              <small>Core Web Vitals</small>
              <strong>Optimal</strong>
            </div>
            <div>
              <small>Search Indexing</small>
              <strong>Structured</strong>
            </div>
          </div>
          <div className="seo-bars">
            <div className="bar-row"><span>Organic Discovery</span><div><i style={{ width: "86%" }} /></div></div>
            <div className="bar-row"><span>Page Speed Score</span><div><i style={{ width: "94%" }} /></div></div>
            <div className="bar-row"><span>Conversion Flow</span><div><i style={{ width: "78%" }} /></div></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="showcase-visual is-crm" aria-hidden="true">
      <div className="crm-board">
        <div className="crm-card">
          <div className="crm-card__head">
            <Users size={15} />
            <span>Lead Pipeline</span>
          </div>
          <div className="crm-rows">
            <div><strong>Brand Partnership</strong><span>New enquiry</span></div>
            <div><strong>Consultation Request</strong><span>Confirmed</span></div>
          </div>
        </div>
        <div className="crm-split">
          <div className="crm-mini">
            <Calendar size={16} />
            <strong>Booking Sync</strong>
            <span>1-on-1 calendar</span>
          </div>
          <div className="crm-mini is-accent">
            <CreditCard size={16} />
            <strong>Checkout</strong>
            <span>Gateway ready</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CapabilityShowcase() {
  const [activeId, setActiveId] = useState("websites");
  const active = capabilities.find((item) => item.id === activeId) ?? capabilities[0];

  return (
    <section className="capability-showcase" aria-label="Platform capabilities">
      <div className="capability-showcase__inner">
        <SectionHeading
          eyebrow="Inside Meevano"
          title="Built like a studio, managed like a workspace"
          description="Explore how Meevano brings websites, branding, growth, and client workflows together."
        />

        <div className="capability-showcase__tabs" role="tablist" aria-label="Capability categories">
          {capabilities.map(({ id, label, icon: Icon }) => {
            const isSelected = id === activeId;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`capability-tab${isSelected ? " is-active" : ""}`}
                onClick={() => setActiveId(id)}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <div className="capability-showcase__stage" role="tabpanel">
          <div className="capability-showcase__info">
            <span className="eyebrow">
              <Layers size={14} aria-hidden="true" />
              {active.eyebrow}
            </span>
            <h3>{active.title}</h3>
            <p>{active.description}</p>
            <ul>
              {active.bullets.map((bullet) => (
                <li key={bullet}>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <SmartLink className="btn btn-primary" to={active.ctaHref}>
              <span>{active.ctaLabel}</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </SmartLink>
          </div>

          <ShowcaseVisual activeId={active.id} />
        </div>
      </div>
    </section>
  );
}
