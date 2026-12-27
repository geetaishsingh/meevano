import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Headset,
  Layers,
  Palette,
  Rocket,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import CapabilityShowcase from "../../components/ui/CapabilityShowcase/CapabilityShowcase";
import SmartLink from "../../components/ui/SmartLink/SmartLink";
import { useScrollRevealFallback } from "../../utils/scrollReveal";
import "./Home.scss";

const heroCards = [
  {
    title: "Personal Brands",
    caption: "Portfolios & creator hubs built to stand out.",
    image: "/images/hero-creator.jpg",
    href: "/services#website-development",
    priority: true,
  },
  {
    title: "Small Businesses",
    caption: "Storefronts & booking sites that convert.",
    image: "/images/hero-business.jpg",
    href: "/services#website-development",
    priority: true,
  },
  {
    title: "Studio Websites",
    caption: "Custom UI/UX across desktop and mobile.",
    image: "/images/hero-studio.jpg",
    href: "/services#website-development",
  },
  {
    title: "E-Commerce",
    caption: "Product catalogs & integrated payments.",
    image: "/images/showcase-commerce.jpg",
    href: "/services#website-development",
  },
  {
    title: "Growth & CRM",
    caption: "SEO, analytics, and automated lead flows.",
    image: "/images/showcase-analytics.jpg",
    href: "/services#business-engagement",
  },
];

const metrics = [
  { value: "40+", label: "Industries & creator niches supported" },
  { value: "100%", label: "Managed hosting, SSL & security" },
  { value: "4x", label: "Faster launch than agency handoffs" },
  { value: "24/7", label: "Monitoring & technical care" },
];

const solutionGrid = [
  {
    title: "Personal Sites",
    image: "/images/hero-creator.jpg",
    tone: "indigo",
    href: "/services#website-development",
  },
  {
    title: "Brand Identity",
    image: "/images/showcase-brand.jpg",
    tone: "royal",
    href: "/services#branding-growth",
  },
  {
    title: "Business Sites",
    image: "/images/hero-business.jpg",
    tone: "azure",
    href: "/services#website-development",
  },
  {
    title: "E-Commerce",
    image: "/images/showcase-commerce.jpg",
    tone: "cyan",
    href: "/services#website-development",
  },
  {
    title: "Studio UI/UX",
    image: "/images/hero-studio.jpg",
    tone: "violet",
    href: "/services#website-development",
  },
  {
    title: "SEO & Analytics",
    image: "/images/showcase-analytics.jpg",
    tone: "teal",
    href: "/services#branding-growth",
  },
  {
    title: "Mobile & CRM",
    image: "/images/showcase-mobile.jpg",
    tone: "emerald",
    href: "/services#business-engagement",
  },
  {
    title: "Team & Support",
    image: "/images/banner-team.jpg",
    tone: "pine",
    href: "/business",
  },
];

const perspectives = [
  {
    tag: "Creators",
    title: "Turning personal brands into high-converting digital hubs",
    image: "/images/hero-creator.jpg",
    href: "/services#branding-growth",
  },
  {
    tag: "Businesses",
    title: "Why managed digital operations beat DIY website builders",
    image: "/images/hero-business.jpg",
    href: "/business",
  },
  {
    tag: "Growth",
    title: "Connecting SEO, booking, and CRM into one seamless flow",
    image: "/images/showcase-analytics.jpg",
    href: "/services#business-engagement",
  },
];

export default function Home() {
  useScrollRevealFallback("[data-reveal]");

  return (
    <main className="home-page">
      {/* 1. Video Hero + 5-Card Visual Strip */}
      <section className="hero-visual">
        <div className="hero-banner-dark">
          <video
            className="hero-banner-video"
            src="/videos/banner-meevano-dark.mp4"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
          <div className="hero-banner-dark__glow" aria-hidden="true" />
          <div className="hero-visual__inner">
            <span className="hero-visual__kicker">
              <Sparkles size={14} aria-hidden="true" />
              <span>Your Digital Growth Partner</span>
            </span>
            <h1>
              You focus on your business. We take care of your{" "}
              <em>digital world.</em>
            </h1>
            <p>
              Meevano is a fully managed digital presence and business growth
              company—handling websites, branding, development, hosting,
              security, leads and ongoing management so you never have to.
            </p>
            <div className="hero-visual__actions">
              <SmartLink className="btn btn-amber-cta" to="/services">
                <span>Explore Services</span>
                <ArrowRight size={16} aria-hidden="true" />
              </SmartLink>
              <SmartLink className="btn btn-hero-outline" to="/business">
                <span>How We Work</span>
              </SmartLink>
            </div>
            <div className="hero-visual__checks">
              <span><Zap size={15} aria-hidden="true" />Fully Managed</span>
              <span><ShieldCheck size={15} aria-hidden="true" />Secure &amp; Reliable</span>
              <span><TrendingUp size={15} aria-hidden="true" />Growth Focused</span>
            </div>
          </div>
        </div>

        <div className="hero-strip-wrap">
          <div className="hero-strip">
            {heroCards.map((card) => (
              <SmartLink className="hero-photo-card" to={card.href} key={card.title}>
                <img
                  src={card.image}
                  alt={card.title}
                  fetchPriority={card.priority ? "high" : undefined}
                  loading={card.priority ? undefined : "lazy"}
                />
                <div className="hero-photo-card__overlay" aria-hidden="true" />
                <div className="hero-photo-card__body">
                  <h3>{card.title}</h3>
                  <p>{card.caption}</p>
                </div>
              </SmartLink>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Interactive Expanding Visual Accordion */}
      <CapabilityShowcase />

      {/* 3. Full-Width Photo Banner + Split Feature Strip */}
      <section className="team-banner-section" data-reveal>
        <div className="team-banner">
          <img
            src="/images/banner-team.jpg"
            alt="Meevano studio specialists collaborating"
            loading="lazy"
          />
          <div className="team-banner__scrim" aria-hidden="true" />
          <div className="team-banner__content">
            <div className="team-banner__left">
              <span className="team-banner__kicker">
                <Users size={14} aria-hidden="true" />
                <span>Dedicated Digital Team</span>
              </span>
              <h2>People who run your digital world, not just hand it over.</h2>
              <p>
                From UI/UX design and custom development to domains, hosting,
                security, and ongoing updates—our specialists stay with you long
                after launch day.
              </p>
              <div className="team-banner__actions">
                <SmartLink className="btn btn-accent-pill" to="/business">
                  <span>How We Work</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </SmartLink>
                <SmartLink className="btn btn-hero-outline" to="/services">
                  <span>Explore Services</span>
                </SmartLink>
              </div>
            </div>

            <div className="team-banner__glass">
              <div>
                <CheckCircle2 size={18} aria-hidden="true" />
                <div>
                  <strong>End-to-End Ownership</strong>
                  <span>Design, build, host &amp; maintain in one studio.</span>
                </div>
              </div>
              <div>
                <ShieldCheck size={18} aria-hidden="true" />
                <div>
                  <strong>Proactive Security</strong>
                  <span>Automated daily backups &amp; SSL hardening.</span>
                </div>
              </div>
              <div>
                <Headset size={18} aria-hidden="true" />
                <div>
                  <strong>Real Human Support</strong>
                  <span>Direct access to specialists when you need updates.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="team-split__inner">
          <SmartLink className="team-split__dark" to="/services#website-management">
            <img src="/images/hero-studio.jpg" alt="Managed digital studio" loading="lazy" />
            <div className="team-split__dark-scrim" aria-hidden="true" />
            <div className="team-split__dark-body">
              <span className="badge-pill">Zero Tech Stress</span>
              <strong>We handle domains, servers, updates &amp; backups.</strong>
            </div>
          </SmartLink>

          <div className="team-split__purple">
            <div>
              <ShieldCheck size={22} aria-hidden="true" />
              <strong>Trusted &amp; Secure</strong>
              <span>SSL, hardening &amp; daily backups.</span>
            </div>
            <div>
              <Zap size={22} aria-hidden="true" />
              <strong>All-in-One Studio</strong>
              <span>Design, dev, SEO &amp; CRM unified.</span>
            </div>
            <div>
              <Headset size={22} aria-hidden="true" />
              <strong>Dedicated Care</strong>
              <span>Real specialists ready to help.</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Transformation & Metrics */}
      <section className="metrics-section" data-reveal>
        <div className="metrics-section__inner">
          <div className="metrics-section__top">
            <div>
              <span className="section-eyebrow">Built For Growth</span>
              <h2>
                From fragmented tools to <em>complete digital management</em>
              </h2>
            </div>
            <p>
              Stop juggling freelancers, hosting dashboards, and analytics plugins.
              Meevano runs your entire online presence as one cohesive system.
            </p>
          </div>

          <div className="metrics-cards">
            <div className="metrics-card">
              <Rocket size={20} aria-hidden="true" />
              <strong>Launch Fast</strong>
              <span>Idea to live presence in 4 guided steps.</span>
            </div>
            <div className="metrics-card">
              <Palette size={20} aria-hidden="true" />
              <strong>Stay Consistent</strong>
              <span>Unified brand look across web and mobile.</span>
            </div>
            <div className="metrics-card">
              <TrendingUp size={20} aria-hidden="true" />
              <strong>Grow Steadily</strong>
              <span>Built-in SEO, CRM &amp; lead capture.</span>
            </div>
          </div>

          <div className="metrics-numbers">
            {metrics.map((m) => (
              <div className="metric-stat" key={m.value}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Alternating 2-Column Photo + Feature Blocks */}
      <section className="split-showcase" data-reveal>
        <div className="split-showcase__inner">
          <div className="split-row">
            <div className="split-row__media">
              <img
                src="/images/feature-handshake.jpg"
                alt="Partnership and dedicated digital management"
                loading="lazy"
              />
            </div>

            <div className="split-row__content">
              <span className="section-eyebrow">Partnership Model</span>
              <h2>Built for clarity, speed, and accountability.</h2>

              <div className="split-mini-grid">
                <div className="split-mini-card">
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <strong>Flexible Plans</strong>
                  <span>Subscription or partnership models tailored to your stage.</span>
                </div>
                <div className="split-mini-card">
                  <Layers size={18} aria-hidden="true" />
                  <strong>Modular Services</strong>
                  <span>Start with a site and add branding, SEO, or CRM anytime.</span>
                </div>
                <div className="split-mini-card is-wide">
                  <Globe size={18} aria-hidden="true" />
                  <strong>Designed for Non-Tech Founders</strong>
                  <span>You focus on customers and craft—we manage every technical detail.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="split-row is-reversed">
            <div className="split-row__media">
              <img
                src="/images/showcase-mobile.jpg"
                alt="Mobile-first website and CRM experience"
                loading="lazy"
              />
              <div className="floating-glass-card">
                <span className="dot-live" aria-hidden="true" />
                <div>
                  <strong>Live &amp; Monitored</strong>
                  <span>Desktop + Mobile Ready · 24/7</span>
                </div>
              </div>
            </div>

            <div className="split-row__content">
              <span className="section-eyebrow">Seamless Operations</span>
              <h2>One team, zero tech headaches.</h2>
              <p>
                Whether you are a creator launching a hub, a local vendor selling
                online, or a growing service brand—every update is one message away.
              </p>

              <div className="split-mini-grid is-two">
                <div className="split-mini-card">
                  <Users size={18} aria-hidden="true" />
                  <strong>Lead &amp; Booking Sync</strong>
                  <span>Capture inquiries and appointments automatically.</span>
                </div>
                <div className="split-mini-card">
                  <ShieldCheck size={18} aria-hidden="true" />
                  <strong>Always Protected</strong>
                  <span>Automated backups and proactive uptime checks.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="dark-pill-cta">
            <div className="dark-pill-cta__glow" aria-hidden="true" />
            <div className="dark-pill-cta__left">
              <span className="dark-pill-cta__icon" aria-hidden="true">
                <Sparkles size={20} />
              </span>
              <div>
                <span className="dark-pill-cta__eyebrow">Partnership Model</span>
                <strong>See how Meevano partners with vendors, creators, and brands.</strong>
              </div>
            </div>
            <SmartLink className="btn btn-accent-pill" to="/business">
              <span>Explore Business Model</span>
              <ArrowRight size={15} aria-hidden="true" />
            </SmartLink>
          </div>
        </div>
      </section>

      {/* 7. 8-Card Visual Solution Grid */}
      <section className="solutions-grid-section" data-reveal>
        <div className="solutions-grid-section__inner">
          <div className="solutions-grid-section__head">
            <span className="section-eyebrow">Everything You Need</span>
            <h2>
              Visual craft meets <em>full-stack management.</em>
            </h2>
          </div>

          <div className="solutions-photo-grid">
            {solutionGrid.map((item) => (
              <SmartLink
                className={`solution-photo-card tone-${item.tone}`}
                to={item.href}
                key={item.title}
              >
                <div className="solution-photo-card__img">
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
                <div className="solution-photo-card__bar">
                  <span>{item.title}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </div>
              </SmartLink>
            ))}
          </div>
        </div>
      </section>

      {/* 8. 3-Card Perspectives Grid */}
      <section className="perspectives-section" data-reveal>
        <div className="perspectives-section__inner">
          <div className="perspectives-section__head">
            <h2>Perspectives on managed growth.</h2>
            <SmartLink className="capability-showcase__all" to="/information">
              <span>Explore FAQ &amp; Info</span>
              <ArrowRight size={15} aria-hidden="true" />
            </SmartLink>
          </div>

          <div className="perspectives-grid">
            {perspectives.map((post) => (
              <SmartLink className="perspective-card" to={post.href} key={post.title}>
                <div className="perspective-card__img">
                  <img src={post.image} alt={post.title} loading="lazy" />
                </div>
                <div className="perspective-card__body">
                  <span className="perspective-card__tag">{post.tag}</span>
                  <h3>{post.title}</h3>
                  <span className="perspective-card__link">
                    Learn more <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </SmartLink>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Dark Aurora CTA + Split CTA */}
      <section className="aurora-cta" data-reveal>
        <div className="aurora-cta__glow" aria-hidden="true" />
        <div className="aurora-cta__inner">
          <span className="aurora-cta__eyebrow">Beyond Websites</span>
          <h2>
            Your digital presence, <em>built and managed at scale.</em>
          </h2>
          <p>Focus on your craft and customers. Let Meevano run the rest.</p>
          <SmartLink className="btn btn-accent-pill" to="/services">
            <span>Explore Services</span>
            <ArrowRight size={16} aria-hidden="true" />
          </SmartLink>
        </div>
      </section>

      <section className="split-cta-bar">
        <div className="split-cta-bar__inner">
          <div>
            <h2>Ready to elevate your digital presence?</h2>
            <p>Build, brand, and manage everything in one studio.</p>
          </div>
          <SmartLink className="btn btn-accent-pill" to="/information">
            <span>Get in Touch</span>
            <ArrowRight size={16} aria-hidden="true" />
          </SmartLink>
        </div>
      </section>
    </main>
  );
}
