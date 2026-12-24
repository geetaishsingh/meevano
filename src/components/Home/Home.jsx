import {
  ArrowRight,
  Check,
  Coins,
  Grid2X2,
  Handshake,
  Headset,
  Image,
  Layers,
  Megaphone,
  Monitor,
  Rocket,
  Settings,
  ShieldCheck,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import "./Home.scss";

const services = [
  { title: "Website Creation", icon: Monitor, tone: "blue" },
  { title: "Website Management", icon: Settings, tone: "purple" },
  { title: "Content Management", icon: Image, tone: "green" },
  { title: "Brand Collaboration", icon: Megaphone, tone: "pink" },
  { title: "SEO & Marketing", icon: TrendingUp, tone: "yellow" },
  { title: "Customer Relationship Management", icon: Handshake, tone: "cyan" },
  { title: "More Services", icon: Grid2X2, tone: "violet" },
];

const steps = [
  { title: "Sign Up", text: "Create your Meevano account.", icon: Rocket, tone: "teal" },
  { title: "Choose Services", text: "Select the services you need.", icon: Layers, tone: "purple" },
  { title: "Set Up & Manage", text: "Customize and manage from one place.", icon: Settings, tone: "orange" },
  { title: "Grow & Succeed", text: "Reach more people and opportunities.", icon: TrendingUp, tone: "green" },
];

const benefits = [
  { title: "Trusted & Secure", icon: ShieldCheck },
  { title: "All-in-One Platform", icon: Zap },
  { title: "Expert Support", icon: Headset },
];

function Home() {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="hero-copy">
          <span className="hero-kicker">Creator • Business • Brand • Education</span>
          <h1>Build, grow &amp; manage your digital presence with <em>Meevano</em></h1>
          <p>Create, manage and grow all your online opportunities in one easy-to-use platform.</p>
          <div className="hero-actions">
            <a className="primary-button" href="/join">Get Started Free<ArrowRight size={17} /></a>
            <a className="secondary-button" href="/services">Explore Services</a>
          </div>
          <div className="hero-checks">
            <span><Check size={16} />Create</span>
            <span><Check size={16} />Manage</span>
            <span><Check size={16} />Grow</span>
            <span><Check size={16} />Collaborate</span>
          </div>
        </div>

        <div className="hero-dashboard" aria-label="Meevano platform preview">
          <div className="dashboard-top">
            <div className="dashboard-logo">M</div>
            <div>
              <strong>Meevano</strong>
              <span>Digital workspace</span>
            </div>
            <div className="dashboard-avatar">M</div>
          </div>
          <div className="dashboard-body">
            <aside>
              <i /><i /><i /><i />
            </aside>
            <div className="dashboard-main">
              <div className="dashboard-welcome">
                <span>Good morning</span>
                <strong>Welcome to Meevano</strong>
              </div>
              <div className="dashboard-cards">
                <div><TrendingUp /><strong>Growth</strong><span>+24%</span></div>
                <div><Handshake /><strong>Partners</strong><span>18 active</span></div>
                <div><Monitor /><strong>Projects</strong><span>12 live</span></div>
              </div>
              <div className="dashboard-chart">
                <div className="chart-bars"><i /><i /><i /><i /><i /><i /></div>
              </div>
            </div>
          </div>
          <div className="floating-card floating-one"><Rocket /><span><strong>Website</strong>Ready to launch</span></div>
          <div className="floating-card floating-two"><TrendingUp /><span><strong>Performance</strong>Growing steadily</span></div>
        </div>
      </section>

      <section className="services-section">
        <div className="section-heading">
          <span>Our Services</span>
          <h2>Everything you need in <em>one platform</em></h2>
          <p>Powerful tools and services to build, manage and grow your online presence.</p>
        </div>
        <div className="services-grid">
          {services.map(({ title, icon: Icon, tone }) => (
            <a className="service-card" href="/services" key={title}>
              <div className={`service-icon ${tone}`}><Icon /></div>
              <h3>{title}</h3>
              <ArrowRight className="service-arrow" size={18} />
            </a>
          ))}
        </div>
      </section>

      <section className="how-section">
        <div className="section-heading">
          <span>How It Works</span>
          <h2>Get started in 4 simple steps</h2>
        </div>
        <div className="steps-grid">
          {steps.map(({ title, text, icon: Icon, tone }, index) => (
            <article className="step-card" key={title}>
              <div className={`step-icon ${tone}`}><Icon /></div>
              <span className="step-number">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="business-section">
        <div className="business-chart">
          <TrendingUp />
          <div className="chart-bars"><i /><i /><i /><i /></div>
        </div>
        <div className="business-copy">
          <span>Our Business Model</span>
          <h2>Helping people and brands grow together</h2>
          <p>A flexible, sustainable model built around partnership, opportunity and measurable growth.</p>
        </div>
        <div className="business-points">
          <div><Handshake /><strong>Partner</strong></div>
          <div><Coins /><strong>Earn</strong></div>
          <div><TrendingUp /><strong>Grow</strong></div>
          <div><Target /><strong>Scale</strong></div>
        </div>
      </section>

      <section className="benefits-section">
        <div className="section-heading">
          <span>Why Meevano</span>
          <h2>Built for confident growth</h2>
        </div>
        <div className="benefits-grid">
          {benefits.map(({ title, icon: Icon }) => (
            <article className="benefit-card" key={title}>
              <Icon />
              <h3>{title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="home-cta">
        <div className="cta-copy">
          <span>Start your journey</span>
          <h2>Ready to grow your digital presence?</h2>
          <p>Create, manage and grow with Meevano.</p>
        </div>
        <a className="cta-button" href="/join">Join Meevano<ArrowRight size={17} /></a>
      </section>
    </main>
  );
}

export default Home;
