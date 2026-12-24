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
import SectionHeading from "../../components/ui/SectionHeading/SectionHeading";
import SmartLink from "../../components/ui/SmartLink/SmartLink";
import "./Home.scss";

const audiences = [
  { icon: UserRound, label: "Creators & Influencers", tone: "indigo" },
  { icon: Briefcase, label: "Professionals & Consultants", tone: "teal" },
  { icon: Award, label: "Public Personalities", tone: "amber" },
  { icon: Megaphone, label: "Businesses & Brands", tone: "rose" },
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
      "Meevano is designed for creators, influencers, independent professionals, public personalities, and growing businesses who want a cohesive, professionally managed digital presence.",
  },
  {
    question: "Can I start with just one service and add more later?",
    answer:
      "Yes. Our catalog is modular—you can start with a personal website or brand identity and add website management, SEO, booking, or CRM capabilities as your needs grow.",
  },
  {
    question: "Do I need technical skills to manage my website?",
    answer:
      "No. Meevano handles hosting, domain setup, security, updates, and backups so you can focus on your work, content, and audience.",
  },
  {
    question: "How do I get started?",
    answer:
      "Explore our services catalog or reach out to our team via the Information page to book a consultation and map out your setup.",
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
              <Sparkles size={14} aria-hidden="true" />
              Digital Presence Studio &amp; Platform
            </span>
            <h1>
              Build, brand &amp; grow your digital presence with <em>Meevano</em>
            </h1>
            <p>
              Helping creators, influencers, professionals, and public
              personalities launch standout websites, cohesive brand identities,
              and connected growth workflows—all in one place.
            </p>
            <div className="home-hero__actions">
              <SmartLink className="btn btn-primary" to="/services">
                <span>Explore Services</span>
                <ArrowRight size={17} aria-hidden="true" />
              </SmartLink>
              <SmartLink className="btn btn-secondary" to="/business">
                <span>How We Partner</span>
              </SmartLink>
            </div>
            <div className="home-hero__checks">
              <span><Check size={15} aria-hidden="true" />Custom Websites</span>
              <span><Check size={15} aria-hidden="true" />Brand Identity</span>
              <span><Check size={15} aria-hidden="true" />Managed Hosting</span>
              <span><Check size={15} aria-hidden="true" />CRM &amp; Growth</span>
            </div>
          </div>

          <div className="hero-stage" aria-label="Meevano studio preview">
            <div className="hero-browser">
              <div className="hero-browser__bar">
                <div className="dots"><i /><i /><i /></div>
                <div className="address">
                  <Globe size={12} aria-hidden="true" />
                  <span>meevano.studio/your-brand</span>
                </div>
                <span className="status-dot" />
              </div>

              <div className="hero-browser__content">
                <div className="preview-header">
                  <div className="preview-avatar">M</div>
                  <div>
                    <strong>Digital Presence Workspace</strong>
                    <span>Web · Brand · SEO · CRM</span>
                  </div>
                  <span className="preview-badge">Active</span>
                </div>

                <div className="preview-grid">
                  <div className="preview-card is-gradient">
                    <Monitor size={18} />
                    <strong>Website Studio</strong>
                    <span>Desktop &amp; mobile ready</span>
                  </div>
                  <div className="preview-card">
                    <Palette size={18} />
                    <strong>Brand Kit</strong>
                    <span>Colors &amp; typography</span>
                  </div>
                  <div className="preview-card">
                    <TrendingUp size={18} />
                    <strong>SEO &amp; Speed</strong>
                    <span>Structured growth</span>
                  </div>
                </div>

                <div className="preview-chart">
                  <div className="preview-chart__head">
                    <span>Audience &amp; Engagement</span>
                    <strong>Connected Channels</strong>
                  </div>
                  <div className="chart-bars">
                    <span style={{ height: "38%" }} />
                    <span style={{ height: "58%" }} />
                    <span style={{ height: "46%" }} />
                    <span style={{ height: "78%" }} />
                    <span className="is-peak" style={{ height: "92%" }} />
                    <span style={{ height: "68%" }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="hero-float is-top" aria-hidden="true">
              <div className="float-icon is-indigo"><Palette size={18} /></div>
              <div>
                <strong>Personal Branding</strong>
                <span>Identity &amp; portfolio</span>
              </div>
            </div>

            <div className="hero-float is-bottom" aria-hidden="true">
              <div className="float-icon is-emerald"><ShieldCheck size={18} /></div>
              <div>
                <strong>Managed &amp; Secure</strong>
                <span>Hosting, SSL &amp; backups</span>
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
