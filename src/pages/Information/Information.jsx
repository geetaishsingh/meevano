import { lazy, useRef } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CalendarCheck,
  Clock3,
  FilePenLine,
  Headset,
  Layers,
  Mail,
  MessageCircle,
  Phone,
  Rocket,
  Settings,
  ShieldCheck,
  Star,
} from "lucide-react";
import FeatureCard from "../../components/ui/FeatureCard/FeatureCard";
import PageHero from "../../components/ui/PageHero/PageHero";
import ProgressiveGrid from "../../components/ui/ProgressiveGrid/ProgressiveGrid";
import SectionHeading from "../../components/ui/SectionHeading/SectionHeading";
import SmartLink from "../../components/ui/SmartLink/SmartLink";
import ViewportSection from "../../components/ui/ViewportSection/ViewportSection";
import { usePageScrollAnimations } from "../../utils/gsapAnimations";
import "./Information.scss";

const CtaBanner = lazy(() => import("../../components/ui/CtaBanner/CtaBanner"));

const quickStartItems = [
  {
    icon: Rocket,
    eyebrow: "New to Meevano?",
    title: "Follow the getting started guide",
    href: "/#how-it-works",
  },
  {
    icon: BookOpen,
    eyebrow: "Looking for an answer?",
    title: "Browse popular topics",
    href: "#popular-heading",
  },
  {
    icon: Headset,
    eyebrow: "Need personal help?",
    title: "Contact the support team",
    href: "mailto:joinmeevano@gmail.com",
  },
];

const supportItems = [
  { icon: MessageCircle, title: "FAQs", text: "Find quick answers to common questions.", href: "#popular-heading", tone: "violet", image: "/images/editorial-reading.jpg" },
  { icon: BookOpen, title: "Help Center", text: "Browse guides, tutorials, and helpful resources.", href: "#popular-heading", tone: "teal", image: "/images/content-management.jpg" },
  { icon: Phone, title: "Contact Us", text: "Call +91 8279895778 for any query or assistance.", href: "tel:+918279895778", tone: "blue", image: "/images/team-support.jpg" },
  { icon: MessageCircle, title: "WhatsApp Support", text: "Get instant help and quick responses on +91 8279895778.", href: "https://wa.me/918279895778", tone: "green", image: "/images/messaging-newsletter.jpg" },
  { icon: Mail, title: "Email Support", text: "Send us an email at joinmeevano@gmail.com.", href: "mailto:joinmeevano@gmail.com", tone: "violet", image: "/images/contact-lead-management.jpg" },
  { icon: CalendarCheck, title: "Book a Consultation", text: "Schedule a one-on-one session with our experts.", href: "/services", tone: "teal", image: "/images/appointment-booking.jpg" },
  { icon: FilePenLine, title: "Submit an Enquiry", text: "Have a question or request? Send us your enquiry.", href: "mailto:joinmeevano@gmail.com", tone: "blue", image: "/images/crm.jpg" },
  { icon: Settings, title: "Technical Support", text: "Get expert help for technical issues and setup.", href: "mailto:joinmeevano@gmail.com", tone: "violet", image: "/images/website-maintenance.jpg" },
  { icon: AlertTriangle, title: "Report a Problem", text: "Let us know about an issue so we can address it.", href: "/trust#reporting", tone: "orange", image: "/images/live-monitoring.jpg" },
  { icon: Star, title: "Feedback & Suggestions", text: "Share your ideas to help us improve Meevano.", href: "mailto:joinmeevano@gmail.com", tone: "pink", image: "/images/product-roadmap-team.jpg" },
  { icon: Rocket, title: "Getting Started Guide", text: "A simple guide to start using Meevano step by step.", href: "/#how-it-works", tone: "teal", image: "/images/ai-automation-small-business.jpg" },
  { icon: Layers, title: "Services & Resources", text: "Explore platform capabilities and service guides.", href: "/services", tone: "blue", image: "/images/fully-managed-services.jpg" },
];

const popularTopics = [
  { title: "Getting started", text: "Create your account, complete your profile, and explore the platform.", href: "/#how-it-works" },
  { title: "Account & security", text: "Update account details, reset a password, and protect your profile.", href: "/trust" },
  { title: "Services & onboarding", text: "Understand available services, setup steps, and delivery timelines.", href: "/services" },
  { title: "Campaign collaboration", text: "Learn how proposals, approvals, deliverables, and feedback work.", href: "/business" },
  { title: "Privacy & safety", text: "Find guidance on reports, privacy controls, and platform safety.", href: "/trust" },
  { title: "Legal & policies", text: "Review terms, data protection, and platform compliance policies.", href: "/legal-policies" },
];

const promises = [
  {
    icon: Clock3,
    title: "Response times",
    text: "Requests are prioritized by urgency. We aim to respond as soon as possible.",
  },
  {
    icon: ShieldCheck,
    title: "Secure sharing",
    text: "Only share the details needed to resolve your request. Avoid passwords and sensitive data.",
  },
  {
    icon: Headset,
    title: "Human assistance",
    text: "Our support team can help with account, platform, payment, and safety questions.",
  },
];

export default function Information() {
  const mainRef = useRef(null);
  usePageScrollAnimations(mainRef);

  return (
    <main className="info-page" ref={mainRef}>
      <PageHero
        image="/images/team-support.jpg"
        eyebrowIcon={Headset}
        eyebrow="Information & support"
        title={
          <>
            <em>Help</em> when you need it.
          </>
        }
        description="Find clear answers, explore practical resources, and connect with the right team to get the support you need. We're here to make your Meevano experience simple, smooth, and hassle-free."
        actionLabel="Explore support"
        actionHref="#support-options"
        panelIcon={Headset}
        statusIcon={MessageCircle}
        statusTitle="Support, made simple"
        statusSubtitle="Guides and people ready to help"
        highlights={[
          { label: "Support", value: "Dedicated", tone: "teal" },
          { label: "Resources", value: "12+ Guides", tone: "indigo" },
          { label: "Response", value: "Prioritized", tone: "emerald" },
        ]}
      />

      <section className="info-support" id="support-options" aria-label="Support options">
        <div className="info-support__inner">
          <SectionHeading
            eyebrow="How can we help?"
            title="Choose the support that fits"
            description="Start with a resource, send a request, or speak directly with our team."
          />

          <div className="info-support__start" data-stagger-grid>
            {quickStartItems.map(({ icon: Icon, eyebrow, title, href }) => (
              <SmartLink to={href} className="start-card" key={title} data-stagger-item>
                <Icon size={22} aria-hidden="true" />
                <div>
                  <span>{eyebrow}</span>
                  <strong>{title}</strong>
                </div>
                <ArrowRight size={17} aria-hidden="true" />
              </SmartLink>
            ))}
          </div>

          <ProgressiveGrid
            items={supportItems}
            initialCount={6}
            batchSize={6}
            className="info-support__grid"
            data-stagger-grid
            renderItem={({ icon, title, text, href, tone, image }) => (
              <FeatureCard
                key={title}
                icon={icon}
                title={title}
                description={text}
                href={href}
                tone={tone}
                image={image}
              />
            )}
          />
        </div>
      </section>

      <section className="info-popular" aria-labelledby="popular-heading">
        <div className="info-popular__header">
          <SectionHeading
            eyebrow="Quick answers"
            title="Popular topics"
            id="popular-heading"
          />
          <p>Browse the questions people ask most often.</p>
        </div>

        <div className="info-popular__grid" data-stagger-grid>
          {popularTopics.map(({ title, text, href }) => (
            <SmartLink className="popular-card" to={href} key={title} data-stagger-item>
              <BookOpen size={20} aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
              <ArrowRight size={17} aria-hidden="true" />
            </SmartLink>
          ))}
        </div>
      </section>

      <section className="info-promises" aria-label="Support service information" data-stagger-grid>
        {promises.map(({ icon: Icon, title, text }) => (
          <article key={title} data-stagger-item>
            <Icon size={24} aria-hidden="true" />
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="info-updates" id="updates" data-reveal-up>
        <div>
          <span>Stay informed</span>
          <h2>News &amp; Updates</h2>
          <p>Learn about new features, services, and important platform announcements.</p>
        </div>
        <SmartLink to="/services" className="btn btn-outline-pill">
          <span>Explore services</span>
          <ArrowRight size={17} aria-hidden="true" />
        </SmartLink>
      </section>

      <ViewportSection minHeight={260}>
        <CtaBanner
          icon={Headset}
          eyebrow="Still need help?"
          title="Our support team is ready."
          description="A dedicated team is available at Shashila Vihar Second, Bulandshahr 203001, Uttar Pradesh, or online."
          email="joinmeevano@gmail.com"
          actionLabel="Get support now"
          actionHref="mailto:joinmeevano@gmail.com"
          variant="slate"
        />
      </ViewportSection>
    </main>
  );
}
