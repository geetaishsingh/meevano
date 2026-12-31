import { Suspense, lazy, useRef, useState } from "react";
import {
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  Crown,
  FileSpreadsheet,
  Gift,
  Handshake,
  Laptop,
  Percent,
  Rocket,
  ShoppingCart,
  TrendingUp,
  UserPlus,
  Wallet,
  X,
} from "lucide-react";
import FeatureCard from "../../components/ui/FeatureCard/FeatureCard";
import PageHero from "../../components/ui/PageHero/PageHero";
import SectionHeading from "../../components/ui/SectionHeading/SectionHeading";
import ViewportSection from "../../components/ui/ViewportSection/ViewportSection";
import { usePageScrollAnimations } from "../../utils/gsapAnimations";
import MagneticWrap from "../../components/motion/MagneticWrap";
import TiltCard from "../../components/motion/TiltCard";
import "./Business.scss";

const AuthModal = lazy(() => import("../../components/ui/AuthModal/AuthModal"));
const CtaBanner = lazy(() => import("../../components/ui/CtaBanner/CtaBanner"));

const creatorJourney = [
  {
    icon: UserPlus,
    title: "Join Meevano",
    description: "Sign up and tell us about your brand, goals, and audience.",
    tone: "teal",
    image: "/images/creators.jpg",
  },
  {
    icon: Laptop,
    title: "Get Your Website",
    description: "We create and configure your personal or business website for you.",
    tone: "blue",
    image: "/images/studio-site.jpg",
  },
  {
    icon: Rocket,
    title: "Grow Your Brand",
    description: "Use your site to showcase work, sell offerings, and get bookings.",
    tone: "indigo",
    image: "/images/digital-marketing-growth.jpg",
  },
  {
    icon: Handshake,
    title: "Earn Together",
    description: "Grow sustainably through transparent subscriptions and commissions.",
    tone: "green",
    image: "/images/partnership-model-1.jpg",
  },
];

const revenueWays = [
  {
    icon: Crown,
    title: "Subscription",
    description: "A simple monthly plan for advanced features, tools, and ongoing support.",
    tone: "teal",
  },
  {
    icon: Percent,
    title: "Transaction Commission",
    description: "A transparent commission on eligible sales and bookings.",
    tone: "blue",
  },
];

const creatorBenefits = [
  "Free Website Setup",
  "Professional Brand Presence",
  "Selling & Engagement Tools",
  "Website Management Options",
];

const allPlanFeatures = [
  "Website Setup",
  "Basic Maintenance",
  "Complete Website Management",
  "Customer Inquiry Management",
  "Traffic Monitoring & Analysis",
  "SEO & Performance Optimization",
  "Hosting & Deployment",
  "Domain Management & SSL Security",
  "Technical Management",
  "Server Monitoring",
];

const plans = [
  {
    name: "Basic",
    price: "₹2,999",
    commission: "20% Commission",
    features: [
      "Website Setup",
      "Basic Maintenance",
      "Complete Website Management",
    ],
  },
  {
    name: "Growth",
    price: "₹6,999",
    commission: "10% Commission",
    popular: true,
    features: [
      "Website Setup",
      "Basic Maintenance",
      "Complete Website Management",
      "Customer Inquiry Management",
      "Traffic Monitoring & Analysis",
      "SEO & Performance Optimization",
    ],
  },
  {
    name: "Premium",
    price: "₹9,999",
    commission: "5% Commission",
    features: [
      "Website Setup",
      "Basic Maintenance",
      "Complete Website Management",
      "Hosting & Deployment",
      "Customer Inquiry Management",
      "Traffic Monitoring & Analysis",
      "SEO & Performance Optimization",
      "Domain Management & SSL Security",
      "Technical Management",
      "Server Monitoring",
    ],
  },
];

const paymentSteps = [
  { step: "01", title: "Customer Payment", icon: ShoppingCart, tone: "teal" },
  { step: "02", title: "Transaction Tracking", icon: FileSpreadsheet, tone: "blue" },
  { step: "03", title: "Fee Disclosure", icon: Percent, tone: "indigo" },
  { step: "04", title: "Creator Payout", icon: Wallet, tone: "green" },
];

export default function Business() {
  const [authMode, setAuthMode] = useState(null);
  const mainRef = useRef(null);
  usePageScrollAnimations(mainRef);

  return (
    <main className="business-page" ref={mainRef}>
      <PageHero
        image="/images/partnership-model-2.jpg"
        eyebrowIcon={Briefcase}
        eyebrow="Business Model"
        title={
          <>
            You focus on your business. We take care of your{" "}
            <em>digital world.</em>
          </>
        }
        description="A flexible, managed-service model combining subscription plans and mutually agreed commission arrangements—so businesses and creators grow without technical overhead."
        actionLabel="View plans"
        actionHref="#subscription-plans"
        panelIcon={TrendingUp}
        statusIcon={Handshake}
        statusTitle="Managed ecosystem"
        statusSubtitle="Subscription & commission options"
        highlights={[
          { label: "Plans From", value: "₹999/mo", tone: "teal" },
          { label: "Commission", value: "From 5%", tone: "indigo" },
          { label: "Tech Setup", value: "Included", tone: "emerald" },
        ]}
      />

      <section className="business-journey" id="business-model">
        <div className="business-journey__inner">
          <SectionHeading
            eyebrow="How Meevano Works"
            title="Four steps from setup to shared growth"
            description="Everything is structured so creators and brands can launch quickly and scale with confidence."
          />
          <div className="business-journey__grid" data-stagger-grid>
            {creatorJourney.map(({ icon, title, description, tone, image }, index) => (
              <div className="journey-item" key={title} data-stagger-item>
                <span className="journey-item__step">0{index + 1}</span>
                <FeatureCard
                  icon={icon}
                  title={title}
                  description={description}
                  tone={tone}
                  image={image}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="business-split">
        <div className="business-split__inner">
          <div className="business-panel">
            <SectionHeading
              eyebrow="Revenue Model"
              title="Two ways Meevano earns"
            />
            <div className="business-panel__cards" data-stagger-grid>
              {revenueWays.map(({ icon, title, description, tone }) => (
                <FeatureCard
                  key={title}
                  icon={icon}
                  title={title}
                  description={description}
                  tone={tone}
                />
              ))}
            </div>
          </div>

          <div className="business-panel is-accent" data-reveal-up>
            <div className="business-panel__badge">
              <Gift size={20} aria-hidden="true" />
              <span>Included Value</span>
            </div>
            <h3>What creators get</h3>
            <p>
              Every plan is built to give you a complete, credible presence
              without technical overhead.
            </p>
            <ul className="creator-checklist" data-stagger-grid>
              {creatorBenefits.map((item) => (
                <li key={item} data-stagger-item>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="pricing-section" id="subscription-plans">
        <div className="pricing-section__inner">
          <SectionHeading
            eyebrow="Subscription Plans"
            title="Clear plans for every stage"
            description="Choose the plan that fits your current stage, with transparent commission rates as you grow."
            align="center"
          />

          <div className="pricing-grid" data-stagger-grid>
            {plans.map((plan) => (
              <TiltCard
                key={plan.name}
                maxTilt={6}
                scaleOnHover={1.02}
                glareOpacity={0.16}
                data-stagger-item
                style={{ display: "flex", borderRadius: "20px" }}
              >
                <article
                  className={`pricing-card${plan.popular ? " is-popular" : ""}`}
                  style={{ width: "100%" }}
                >
                {plan.popular && (
                  <span className="pricing-card__badge">
                    <Crown size={13} aria-hidden="true" />
                    Most Popular
                  </span>
                )}
                <h3>{plan.name}</h3>
                <div className="pricing-card__price">
                  <strong>{plan.price}</strong>
                  <span>/month</span>
                </div>
                <div className="pricing-card__commission">{plan.commission}</div>

                <ul>
                  {allPlanFeatures.map((feat) => {
                    const included = plan.features.includes(feat);
                    return (
                      <li className={included ? undefined : "is-excluded"} key={feat}>
                        {included ? (
                          <Check size={16} aria-hidden="true" />
                        ) : (
                          <X size={16} aria-hidden="true" />
                        )}
                        <span>{feat}</span>
                      </li>
                    );
                  })}
                </ul>

                <MagneticWrap strength={0.16} style={{ width: "100%" }}>
                  <button
                    type="button"
                    className={`btn ${plan.popular ? "btn-primary" : "btn-secondary"}`}
                    onClick={() => setAuthMode("join")}
                    style={{ width: "100%" }}
                  >
                    <span>Get Started</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </MagneticWrap>
              </article>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="payment-journey" aria-label="Payment Journey">
        <div className="payment-journey__inner">
          <SectionHeading
            eyebrow="Payment Journey"
            title="Transparent from checkout to payout"
            align="center"
          />
          <div className="payment-steps" data-stagger-grid>
            {paymentSteps.map(({ step, title, icon: Icon, tone }) => (
              <div className="payment-step" key={step} data-stagger-item>
                <span className="payment-step__num">Step {step}</span>
                <div className={`payment-step__icon tone-${tone}`} aria-hidden="true">
                  <Icon size={22} />
                </div>
                <h3>{title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ViewportSection minHeight={260}>
        <CtaBanner
          eyebrow="Partner with Meevano"
          title="Build your online presence with Meevano"
          description="Get your personal website, access powerful tools, and grow your brand with a clear and transparent business model."
          email="joinmeevano@gmail.com"
          actionLabel="Explore services"
          actionHref="/services"
        />
      </ViewportSection>

      {authMode !== null && (
        <Suspense fallback={null}>
          <AuthModal
            mode={authMode}
            onClose={() => setAuthMode(null)}
            onSwitchMode={(next) => setAuthMode(next)}
          />
        </Suspense>
      )}
    </main>
  );
}
