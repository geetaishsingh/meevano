import { lazy, useRef } from "react";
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
import { motion } from "motion/react";
import LazyImage from "../../components/ui/LazyImage/LazyImage";
import ProgressiveGrid from "../../components/ui/ProgressiveGrid/ProgressiveGrid";
import SmartLink from "../../components/ui/SmartLink/SmartLink";
import ViewportSection from "../../components/ui/ViewportSection/ViewportSection";
import MagneticWrap from "../../components/motion/MagneticWrap";
import TiltCard from "../../components/motion/TiltCard";
import { usePageScrollAnimations } from "../../utils/gsapAnimations";
import { usePrefersReducedMotion } from "../../utils/motionPreferences";
import "./Home.scss";

const CapabilityShowcase = lazy(() =>
  import("../../components/ui/CapabilityShowcase/CapabilityShowcase")
);
const ThreeAmbientField = lazy(() =>
  import("../../components/motion/ThreeAmbientField")
);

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
  { value: "40+", countTo: 40, suffix: "+", label: "Industries & creator niches supported" },
  { value: "100%", countTo: 100, suffix: "%", label: "Managed hosting, SSL & security" },
  { value: "4x", countTo: 4, suffix: "x", label: "Faster launch than agency handoffs" },
  { value: "24/7", label: "Monitoring & technical care" },
];

const solutionGrid = [
  {
    title: "Personal Sites",
    image: "/images/home-bg.jpg",
    tone: "indigo",
    href: "/services#website-development",
  },
  {
    title: "Brand Identity",
    image: "/images/brand-identity.jpg",
    tone: "royal",
    href: "/services#branding-growth",
  },
  {
    title: "Business Sites",
    image: "/images/business-websites.jpg",
    tone: "azure",
    href: "/services#website-development",
  },
  {
    title: "E-Commerce",
    image: "/images/ecommerce-websites.jpg",
    tone: "cyan",
    href: "/services#website-development",
  },
  {
    title: "Studio UI/UX",
    image: "/images/modern-website-design.jpg",
    tone: "violet",
    href: "/services#website-development",
  },
  {
    title: "SEO & Analytics",
    image: "/images/seo-analysis.jpg",
    tone: "teal",
    href: "/services#branding-growth",
  },
  {
    title: "Mobile & CRM",
    image: "/images/mobile-crm.jpg",
    tone: "emerald",
    href: "/services#business-engagement",
  },
  {
    title: "Team & Support",
    image: "/images/team-support.jpg",
    tone: "pine",
    href: "/business",
  },
];

const perspectives = [
  {
    tag: "Creators",
    title: "Turning personal brands into high-converting digital hubs",
    image: "/images/creators.jpg",
    href: "/services#branding-growth",
  },
  {
    tag: "Businesses",
    title: "Why managed digital operations beat DIY website builders",
    image: "/images/home-bg2.jpg",
    href: "/business",
  },
  {
    tag: "Growth",
    title: "Connecting SEO, booking, and CRM into one seamless flow",
    image: "/images/digital-marketing-growth.jpg",
    href: "/services#business-engagement",
  },
];

const heroContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
    },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.68, ease: [0.22, 1, 0.36, 1] },
  },
};

const headlineWords = [
  "You",
  "focus",
  "on",
  "your",
  "business.",
  "We",
  "take",
  "care",
  "of",
  "your",
];

function KineticHeroTitle({ reducedMotion }) {
  if (reducedMotion) {
    return (
      <h1>
        You focus on your business. We take care of your <em>digital world.</em>
      </h1>
    );
  }

  return (
    <motion.h1
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.045, delayChildren: 0.1 },
        },
      }}
      style={{ perspective: 900 }}
    >
      {headlineWords.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          style={{ display: "inline-block", marginRight: "0.26em", transformOrigin: "50% 80%" }}
          variants={{
            hidden: { opacity: 0, y: 34, rotateX: 48 },
            visible: {
              opacity: 1,
              y: 0,
              rotateX: 0,
              transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
            },
          }}
        >
          {word}
        </motion.span>
      ))}
      <motion.em
        style={{ display: "inline-block", transformOrigin: "50% 80%" }}
        variants={{
          hidden: { opacity: 0, y: 34, rotateX: 48, scale: 0.94 },
          visible: {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
          },
        }}
      >
        digital world.
      </motion.em>
    </motion.h1>
  );
}

export default function Home() {
  const mainRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  usePageScrollAnimations(mainRef);

  return (
    <main className="home-page" ref={mainRef}>
      {/* 1. Video Hero + Three.js 3D Ambient Field + 5-Card Visual Strip */}
      <section className="hero-visual">
        <div className="hero-banner-dark">
          <video
            className="hero-banner-video"
            src="/videos/banner-meevano-dark.mp4"
            preload="metadata"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
          <div className="hero-banner-dark__glow" aria-hidden="true" />
          <motion.div
            className="hero-visual__inner"
            variants={heroContainerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.span className="hero-visual__kicker" variants={heroItemVariants}>
              <Sparkles size={14} aria-hidden="true" />
              <span>Your Digital Growth Partner</span>
            </motion.span>
            <KineticHeroTitle reducedMotion={reducedMotion} />
            <motion.p variants={heroItemVariants}>
              Meevano is a fully managed digital presence and business growth
              company—handling websites, branding, development, hosting,
              security, leads and ongoing management so you never have to.
            </motion.p>
            <motion.div className="hero-visual__actions" variants={heroItemVariants}>
              <MagneticWrap strength={0.2}>
                <SmartLink className="btn btn-amber-cta" to="/services">
                  <span>Explore Services</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </SmartLink>
              </MagneticWrap>
              <MagneticWrap strength={0.16}>
                <SmartLink className="btn btn-hero-outline" to="/business">
                  <span>How We Work</span>
                </SmartLink>
              </MagneticWrap>
            </motion.div>
            <motion.div className="hero-visual__checks" variants={heroItemVariants}>
              <span><Zap size={15} aria-hidden="true" />Fully Managed</span>
              <span><ShieldCheck size={15} aria-hidden="true" />Secure &amp; Reliable</span>
              <span><TrendingUp size={15} aria-hidden="true" />Growth Focused</span>
            </motion.div>
          </motion.div>
        </div>

        <div className="hero-strip-wrap">
          <div className="hero-strip" data-stagger-grid>
            {heroCards.map((card) => (
              <TiltCard
                key={card.title}
                maxTilt={9}
                scaleOnHover={1.04}
                glareOpacity={0.22}
                data-stagger-item
                style={{ display: "flex", borderRadius: "18px" }}
              >
                <SmartLink className="hero-photo-card" to={card.href} style={{ width: "100%" }}>
                  <LazyImage
                    src={card.image}
                    alt={card.title}
                    priority={Boolean(card.priority)}
                  />
                  <div className="hero-photo-card__overlay" aria-hidden="true" />
                  <div className="hero-photo-card__body">
                    <h3>{card.title}</h3>
                    <p>{card.caption}</p>
                  </div>
                </SmartLink>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Interactive Expanding Visual Accordion */}
      <ViewportSection minHeight={480}>
        <CapabilityShowcase />
      </ViewportSection>

      {/* 3. Full-Width Photo Banner + Split Feature Strip */}
      <section className="team-banner-section" id="how-it-works">
        <div className="team-banner" data-scrub-scale>
          <LazyImage
            src="/images/product-roadmap-team.jpg"
            alt="Meevano studio specialists collaborating"
            data-parallax="-26"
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
                <MagneticWrap strength={0.18}>
                  <SmartLink className="btn btn-accent-pill" to="/business">
                    <span>How We Work</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </SmartLink>
                </MagneticWrap>
                <SmartLink className="btn btn-hero-outline" to="/services">
                  <span>Explore Services</span>
                </SmartLink>
              </div>
            </div>

            <div className="team-banner__glass" data-stagger-grid>
              <div data-stagger-item>
                <CheckCircle2 size={18} aria-hidden="true" />
                <div>
                  <strong>End-to-End Ownership</strong>
                  <span>Design, build, host &amp; maintain in one studio.</span>
                </div>
              </div>
              <div data-stagger-item>
                <ShieldCheck size={18} aria-hidden="true" />
                <div>
                  <strong>Proactive Security</strong>
                  <span>Automated daily backups &amp; SSL hardening.</span>
                </div>
              </div>
              <div data-stagger-item>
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
          <SmartLink className="team-split__dark" to="/services#website-management" data-reveal-up>
            <LazyImage src="/images/fully-managed-services.jpg" alt="Managed digital studio" data-parallax="-18" />
            <div className="team-split__dark-scrim" aria-hidden="true" />
            <div className="team-split__dark-body">
              <span className="badge-pill">Zero Tech Stress</span>
              <strong>We handle domains, servers, updates &amp; backups.</strong>
            </div>
          </SmartLink>

          <div className="team-split__purple" data-stagger-grid>
            <div data-stagger-item>
              <ShieldCheck size={22} aria-hidden="true" />
              <strong>Trusted &amp; Secure</strong>
              <span>SSL, hardening &amp; daily backups.</span>
            </div>
            <div data-stagger-item>
              <Zap size={22} aria-hidden="true" />
              <strong>All-in-One Studio</strong>
              <span>Design, dev, SEO &amp; CRM unified.</span>
            </div>
            <div data-stagger-item>
              <Headset size={22} aria-hidden="true" />
              <strong>Dedicated Care</strong>
              <span>Real specialists ready to help.</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Transformation & Metrics */}
      <section className="metrics-section">
        <div className="metrics-section__inner">
          <div className="metrics-section__top" data-reveal-up>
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

          <div className="metrics-cards" data-stagger-grid>
            <div className="metrics-card" data-stagger-item>
              <Rocket size={20} aria-hidden="true" />
              <strong>Launch Fast</strong>
              <span>Idea to live presence in 4 guided steps.</span>
            </div>
            <div className="metrics-card" data-stagger-item>
              <Palette size={20} aria-hidden="true" />
              <strong>Stay Consistent</strong>
              <span>Unified brand look across web and mobile.</span>
            </div>
            <div className="metrics-card" data-stagger-item>
              <TrendingUp size={20} aria-hidden="true" />
              <strong>Grow Steadily</strong>
              <span>Built-in SEO, CRM &amp; lead capture.</span>
            </div>
          </div>

          <div className="metrics-numbers" data-stagger-grid>
            {metrics.map((m) => (
              <div className="metric-stat" key={m.value} data-stagger-item>
                <strong
                  data-count-to={m.countTo}
                  data-count-suffix={m.suffix}
                >
                  {m.value}
                </strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Alternating 2-Column Photo + Feature Blocks */}
      <section className="split-showcase">
        <div className="split-showcase__inner">
          <div className="split-row">
            <div className="split-row__media" data-clip-reveal>
              <LazyImage
                src="/images/partnership-model-1.jpg"
                alt="Partnership and dedicated digital management"
                data-parallax="-20"
              />
            </div>

            <div className="split-row__content">
              <span className="section-eyebrow" data-reveal-up>Partnership Model</span>
              <h2 data-reveal-up>Built for clarity, speed, and accountability.</h2>

              <div className="split-mini-grid" data-stagger-grid>
                <div className="split-mini-card" data-stagger-item>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <strong>Flexible Plans</strong>
                  <span>Subscription or partnership models tailored to your stage.</span>
                </div>
                <div className="split-mini-card" data-stagger-item>
                  <Layers size={18} aria-hidden="true" />
                  <strong>Modular Services</strong>
                  <span>Start with a site and add branding, SEO, or CRM anytime.</span>
                </div>
                <div className="split-mini-card is-wide" data-stagger-item>
                  <Globe size={18} aria-hidden="true" />
                  <strong>Designed for Non-Tech Founders</strong>
                  <span>You focus on customers and craft—we manage every technical detail.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="split-row is-reversed">
            <div className="split-row__media" data-clip-reveal>
              <LazyImage
                src="/images/live-monitoring.jpg"
                alt="Mobile-first website and CRM experience"
                data-parallax="-20"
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
              <span className="section-eyebrow" data-reveal-up>Seamless Operations</span>
              <h2 data-reveal-up>One team, zero tech headaches.</h2>
              <p data-reveal-up>
                Whether you are a creator launching a hub, a local vendor selling
                online, or a growing service brand—every update is one message away.
              </p>

              <div className="split-mini-grid is-two" data-stagger-grid>
                <div className="split-mini-card" data-stagger-item>
                  <Users size={18} aria-hidden="true" />
                  <strong>Lead &amp; Booking Sync</strong>
                  <span>Capture inquiries and appointments automatically.</span>
                </div>
                <div className="split-mini-card" data-stagger-item>
                  <ShieldCheck size={18} aria-hidden="true" />
                  <strong>Always Protected</strong>
                  <span>Automated backups and proactive uptime checks.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="dark-pill-cta" data-scrub-scale>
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
            <MagneticWrap strength={0.18}>
              <SmartLink className="btn btn-accent-pill" to="/business">
                <span>Explore Business Model</span>
                <ArrowRight size={15} aria-hidden="true" />
              </SmartLink>
            </MagneticWrap>
          </div>
        </div>
      </section>

      {/* 7. 8-Card Visual Solution Grid */}
      <section className="solutions-grid-section">
        <div className="solutions-grid-section__inner">
          <div className="solutions-grid-section__head" data-reveal-up>
            <span className="section-eyebrow">Everything You Need</span>
            <h2>
              Visual craft meets <em>full-stack management.</em>
            </h2>
          </div>

          <ProgressiveGrid
            items={solutionGrid}
            initialCount={4}
            batchSize={4}
            className="solutions-photo-grid"
            data-stagger-grid
            renderItem={(item) => (
              <TiltCard
                key={item.title}
                maxTilt={8}
                scaleOnHover={1.035}
                glareOpacity={0.2}
                data-stagger-item
                style={{ display: "flex", borderRadius: "18px" }}
              >
                <SmartLink
                  className={`solution-photo-card tone-${item.tone}`}
                  to={item.href}
                  style={{ width: "100%" }}
                >
                  <div className="solution-photo-card__img">
                    <LazyImage src={item.image} alt={item.title} />
                  </div>
                  <div className="solution-photo-card__bar">
                    <span>{item.title}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </div>
                </SmartLink>
              </TiltCard>
            )}
          />
        </div>
      </section>

      {/* 8. 3-Card Perspectives Grid */}
      <section className="perspectives-section">
        <div className="perspectives-section__inner">
          <div className="perspectives-section__head" data-reveal-up>
            <h2>Perspectives on managed growth.</h2>
            <SmartLink className="capability-showcase__all" to="/information">
              <span>Explore FAQ &amp; Info</span>
              <ArrowRight size={15} aria-hidden="true" />
            </SmartLink>
          </div>

          <div className="perspectives-grid" data-stagger-grid>
            {perspectives.map((post) => (
              <TiltCard
                key={post.title}
                maxTilt={7}
                scaleOnHover={1.03}
                glareOpacity={0.18}
                data-stagger-item
                style={{ display: "flex", borderRadius: "18px" }}
              >
                <SmartLink
                  className="perspective-card"
                  to={post.href}
                  style={{ width: "100%" }}
                >
                  <div className="perspective-card__img">
                    <LazyImage src={post.image} alt={post.title} />
                  </div>
                  <div className="perspective-card__body">
                    <span className="perspective-card__tag">{post.tag}</span>
                    <h3>{post.title}</h3>
                    <span className="perspective-card__link">
                      Learn more <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </SmartLink>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Dark Aurora CTA + Split CTA */}
      <ViewportSection minHeight={360}>
        <section className="aurora-cta" data-scrub-scale>
          <ThreeAmbientField variant="cta" />
        <div className="aurora-cta__glow" aria-hidden="true" />
        <div className="aurora-cta__inner">
          <span className="aurora-cta__eyebrow">Beyond Websites</span>
          <h2>
            Your digital presence, <em>built and managed at scale.</em>
          </h2>
          <p>Focus on your craft and customers. Let Meevano run the rest.</p>
          <MagneticWrap strength={0.2}>
            <SmartLink className="btn btn-accent-pill" to="/services">
              <span>Explore Services</span>
              <ArrowRight size={16} aria-hidden="true" />
            </SmartLink>
          </MagneticWrap>
        </div>
      </section>
      </ViewportSection>

      <section className="split-cta-bar" data-reveal-up>
        <div className="split-cta-bar__inner">
          <div>
            <h2>Ready to elevate your digital presence?</h2>
            <p>Build, brand, and manage everything in one studio.</p>
          </div>
          <MagneticWrap strength={0.18}>
            <SmartLink className="btn btn-accent-pill" to="/information">
              <span>Get in Touch</span>
              <ArrowRight size={16} aria-hidden="true" />
            </SmartLink>
          </MagneticWrap>
        </div>
      </section>
    </main>
  );
}
