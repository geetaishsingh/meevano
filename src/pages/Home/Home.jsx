import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Coins,
  Globe,
  Handshake,
  Headset,
  Layers,
  Megaphone,
  Monitor,
  Palette,
  Rocket,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  UserRound,
  Users,
  Zap,
} from "lucide-react";
import CapabilityShowcase from "../../components/ui/CapabilityShowcase/CapabilityShowcase";
import CtaBanner from "../../components/ui/CtaBanner/CtaBanner";
import FaqAccordion from "../../components/ui/FaqAccordion/FaqAccordion";
import FeatureCard from "../../components/ui/FeatureCard/FeatureCard";
import HeroBackdrop from "../../components/ui/HeroBackdrop/HeroBackdrop";
import SectionHeading from "../../components/ui/SectionHeading/SectionHeading";
import SmartLink from "../../components/ui/SmartLink/SmartLink";
import "./Home.scss";

const audiences = [
  { icon: UserRound, label: "Vendors & Small Businesses", tone: "indigo" },
  { icon: Briefcase, label: "Entrepreneurs & Service Providers", tone: "teal" },
  { icon: Award, label: "Creators & Influencers", tone: "amber" },
  { icon: Megaphone, label: "Professionals & Brands", tone: "rose" },
];

const bentoServices = [
  {
    title: "Website Development",
    description:
      "Personal websites, portfolios, creator hubs, business sites, e-commerce storefronts, and high-converting landing pages.",
    icon: Monitor,
    href: "/services#website-development",
    variant: "is-wide is-mint",
    tags: ["Personal Sites", "Portfolios", "E-commerce"],
    preview: "browser",
  },
  {
    title: "Personal Branding & Identity",
    description:
      "Distinctive visual identity, typography, and profile positioning that make your name memorable.",
    icon: Palette,
    href: "/services#branding-growth",
    variant: "is-indigo",
    tags: ["Brand Kit", "Identity"],
    preview: "palette",
  },
  {
    title: "Website Management & Security",
    description:
      "Managed hosting, domains, backups, security hardening, and ongoing performance optimization.",
    icon: ShieldCheck,
    href: "/services#website-management",
    variant: "is-amber",
    tags: ["Hosting", "Backups", "Speed"],
  },
  {
    title: "SEO, Analytics & Growth",
    description:
      "Search visibility, structured content management, and conversion optimization built for steady discovery.",
    icon: TrendingUp,
    href: "/services#branding-growth",
    variant: "is-rose",
    tags: ["SEO", "Analytics"],
  },
  {
    title: "CRM, Booking & Engagement",
    description:
      "Lead pipelines, appointment scheduling, newsletters, social links, and payment gateway integrations.",
    icon: Users,
    href: "/services#business-engagement",
    variant: "is-wide is-dark",
    tags: ["CRM", "Booking", "Payments"],
    preview: "crm",
  },
];

const steps = [
  { title: "Sign Up", text: "Create your Meevano account and share your goals.", icon: Rocket, tone: "teal" },
  { title: "Choose Services", text: "Pick the website, branding, and growth tools you need.", icon: Layers, tone: "purple" },
  { title: "Launch & Manage", text: "We build, configure, and manage everything in one place.", icon: Settings, tone: "orange" },
  { title: "Grow & Scale", text: "Reach more people, partners, and opportunities.", icon: TrendingUp, tone: "green" },
];

const benefits = [
  { title: "Trusted & Secure", description: "Privacy-first controls, backups, and reliable infrastructure.", icon: ShieldCheck, tone: "teal" },
  { title: "All-in-One Studio", description: "Design, development, management, and CRM in one place.", icon: Zap, tone: "blue" },
  { title: "Dedicated Support", description: "Real specialists ready to help with updates and growth.", icon: Headset, tone: "green" },
];

const businessPoints = [
  { title: "Partner", icon: Handshake },
  { title: "Earn", icon: Coins },
  { title: "Grow", icon: TrendingUp },
  { title: "Scale", icon: Target },
];

const faqs = [
  {
    question: "Who is Meevano built for?",
    answer:
      "Meevano is built for vendors, small businesses, entrepreneurs, creators, influencers, professionals, and service providers—regardless of size or technical knowledge.",
  },
  {
    question: "How is Meevano different from a typical web agency?",
    answer:
      "We don't simply develop websites and hand them over. Meevano takes responsibility for managing your entire digital ecosystem—planning, UI/UX, development, domains, hosting, deployment, servers, security, backups, and ongoing growth.",
  },
  {
    question: "Do I need technical skills to manage my website?",
    answer:
      "No. You focus on your business, products, and customers while Meevano handles your digital infrastructure, updates, performance, and technical support.",
  },
  {
    question: "How does Meevano's pricing and business model work?",
    answer:
      "We operate through flexible subscription-based services and mutually agreed commission-based arrangements so you can establish a strong online presence without technical complexity.",
  },
];

export default function Home() {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="home-hero__orb is-one" aria-hidden="true" />
        <div className="home-hero__orb is-two" aria-hidden="true" />

        <div className="home-hero__inner">
          <div className="home-hero__copy">
            <span className="home-hero__kicker">
              Your Digital Growth Partner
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
            <div className="home-hero__actions">
              <SmartLink className="btn btn-primary" to="/services">
                <span>Explore Services</span>
                <ArrowRight size={17} aria-hidden="true" />
              </SmartLink>
              <SmartLink className="btn btn-secondary" to="/business">
                <span>How We Work</span>
              </SmartLink>
            </div>
            <div className="home-hero__checks">
              <span><Zap size={15} aria-hidden="true" />Fully Managed</span>
              <span><ShieldCheck size={15} aria-hidden="true" />Secure &amp; Reliable</span>
              <span><TrendingUp size={15} aria-hidden="true" />Growth Focused</span>
            </div>
          </div>

          <div className="hero-stage" aria-label="Meevano studio preview">
            <HeroBackdrop className="hero-stage__m" />

            <div className="hero-browser">
              <div className="hero-browser__bar">
                <div className="dots"><i /><i /><i /></div>
                <div className="address">
                  <Globe size={12} aria-hidden="true" />
                  <span>meevano.studio</span>
                </div>
                <span className="status-dot" />
              </div>

              <div className="hero-browser__content">
                <div className="preview-header">
                  <div className="preview-avatar">M</div>
                  <div>
                    <strong>Meevano</strong>
                    <span>Digital Presence Workspace</span>
                  </div>
                  <span className="preview-badge">Active</span>
                </div>

                <div className="preview-grid">
                  <div className="preview-card">
                    <span>Website Visitors</span>
                    <strong>24,580</strong>
                    <em>+12%</em>
                  </div>
                  <div className="preview-card">
                    <span>Leads</span>
                    <strong>3,420</strong>
                    <em>+14%</em>
                  </div>
                  <div className="preview-card is-gradient">
                    <span>Growth</span>
                    <strong>+56%</strong>
                    <div className="mini-bars" aria-hidden="true">
                      <span style={{ height: "42%" }} />
                      <span style={{ height: "64%" }} />
                      <span style={{ height: "88%" }} />
                      <span style={{ height: "100%" }} />
                    </div>
                  </div>
                </div>

                <div className="preview-chart">
                  <svg viewBox="0 0 360 88" preserveAspectRatio="none" aria-hidden="true">
                    <defs>
                      <linearGradient id="heroWaveGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#146c70" stopOpacity="0.62" />
                        <stop offset="100%" stopColor="#4ec2be" stopOpacity="0.06" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,74 C38,68 58,42 96,46 C134,50 156,28 196,34 C236,40 264,18 304,22 C330,25 346,12 360,8 L360,88 L0,88 Z"
                      fill="url(#heroWaveGrad)"
                    />
                    <path
                      d="M0,74 C38,68 58,42 96,46 C134,50 156,28 196,34 C236,40 264,18 304,22 C330,25 346,12 360,8"
                      fill="none"
                      stroke="#146c70"
                      strokeWidth="2.5"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="hero-float is-top" aria-hidden="true">
              <div className="float-icon is-indigo"><Users size={17} /></div>
              <div>
                <strong>Personal Branding</strong>
              </div>
            </div>

            <div className="hero-float is-bottom" aria-hidden="true">
              <div className="float-icon is-teal-circle"><ArrowUpRight size={18} /></div>
              <div>
                <strong>Your Brand</strong>
                <span>Online &amp; Growing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="audience-strip" aria-label="Who Meevano is built for">
        <div className="audience-strip__inner">
          <span className="audience-strip__label">Designed for</span>
          <div className="audience-strip__list">
            {audiences.map(({ icon: Icon, label, tone }) => (
              <div className={`audience-pill tone-${tone}`} key={label}>
                <Icon size={17} aria-hidden="true" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bento-services">
        <div className="bento-services__inner">
          <div className="bento-services__header">
            <SectionHeading
              eyebrow="Services & Capabilities"
              title={
                <>
                  Everything your digital presence needs in <em>one studio</em>
                </>
              }
              description="From personal websites and brand identity to managed hosting, SEO, and CRM—explore modular services built to work together."
            />
            <SmartLink className="btn btn-outline-pill" to="/services">
              <span>View full catalog</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </SmartLink>
          </div>

          <div className="bento-grid">
            {bentoServices.map(({ title, description, icon: Icon, href, variant, tags, preview }) => (
              <SmartLink className={`bento-card ${variant}`} to={href} key={title}>
                <div className="bento-card__top">
                  <div className="bento-card__icon" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <ArrowUpRight className="bento-card__arrow" size={18} aria-hidden="true" />
                </div>

                <div className="bento-card__body">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>

                {preview === "browser" && (
                  <div className="bento-preview is-browser" aria-hidden="true">
                    <span className="bar" />
                    <div className="blocks"><i /><i /><i /></div>
                  </div>
                )}

                {preview === "palette" && (
                  <div className="bento-preview is-palette" aria-hidden="true">
                    <span className="dot d1" />
                    <span className="dot d2" />
                    <span className="dot d3" />
                    <span className="dot d4" />
                  </div>
                )}

                {preview === "crm" && (
                  <div className="bento-preview is-crm" aria-hidden="true">
                    <div><strong>New Lead</strong><span>Booked</span></div>
                    <div><strong>Newsletter</strong><span>Synced</span></div>
                  </div>
                )}

                <div className="bento-card__tags">
                  {tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </SmartLink>
            ))}
          </div>
        </div>
      </section>

      <CapabilityShowcase />

      <section className="home-section is-mint" id="how-it-works">
        <div className="home-section__inner">
          <SectionHeading
            eyebrow="How It Works"
            title="From idea to live presence in 4 steps"
            description="A clear, guided process so you never have to juggle multiple agencies or tools."
          />
          <div className="steps-grid">
            {steps.map(({ title, text, icon: Icon, tone }, index) => (
              <article className="step-card" key={title}>
                <div className={`step-card__icon tone-${tone}`} aria-hidden="true">
                  <Icon size={22} />
                </div>
                <span className="step-card__number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-section__inner">
          <div className="business-banner">
            <div className="business-banner__chart" aria-hidden="true">
              <TrendingUp size={40} />
              <div className="chart-bars">
                <span style={{ height: "40%" }} />
                <span style={{ height: "65%" }} />
                <span className="is-peak" style={{ height: "85%" }} />
                <span style={{ height: "55%" }} />
              </div>
            </div>

            <div className="business-banner__copy">
              <span>Our Business Model</span>
              <h2>Helping people and brands grow together</h2>
              <p>
                A flexible, sustainable model built around partnership,
                opportunity, and measurable growth.
              </p>
            </div>

            <div className="business-banner__points">
              {businessPoints.map(({ title, icon: Icon }) => (
                <div key={title}>
                  <Icon size={18} aria-hidden="true" />
                  <strong>{title}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="benefits-grid">
            {benefits.map(({ title, description, icon, tone }) => (
              <FeatureCard
                key={title}
                icon={icon}
                title={title}
                description={description}
                tone={tone}
                layout="row"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="home-faq">
        <div className="home-faq__inner">
          <div className="home-faq__side">
            <SectionHeading
              eyebrow="FAQ"
              title="Common questions, answered"
              description="Everything you need to know about getting started with Meevano."
            />
            <SmartLink className="btn btn-secondary" to="/information">
              <span>Visit Information &amp; Support</span>
              <ArrowRight size={16} aria-hidden="true" />
            </SmartLink>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <CtaBanner
        eyebrow="Start your journey"
        title="Ready to elevate your digital presence?"
        description="Build, brand, and manage everything with Meevano."
        actionLabel="Explore Services"
        actionHref="/services"
      />
    </main>
  );
}
