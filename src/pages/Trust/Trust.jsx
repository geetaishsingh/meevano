import { lazy, useRef } from "react";
import {
  Award,
  CheckCircle2,
  Eye,
  GraduationCap,
  Headset,
  LockKeyhole,
  Megaphone,
  MessageSquareWarning,
  ShieldCheck,
  Store,
  Tag,
  UserRound,
  Users,
} from "lucide-react";
import FeatureCard from "../../components/ui/FeatureCard/FeatureCard";
import PageHero from "../../components/ui/PageHero/PageHero";
import SectionHeading from "../../components/ui/SectionHeading/SectionHeading";
import ViewportSection from "../../components/ui/ViewportSection/ViewportSection";
import { usePageScrollAnimations } from "../../utils/gsapAnimations";
import "./Trust.scss";

const CtaBanner = lazy(() => import("../../components/ui/CtaBanner/CtaBanner"));

const pillars = [
  { icon: ShieldCheck, title: "Safe & secure", text: "Account safeguards and platform controls help protect every interaction.", tone: "teal", image: "/images/website-security-monitoring.jpg" },
  { icon: Eye, title: "Clear & transparent", text: "Straightforward policies explain how decisions are made and actions are handled.", tone: "blue", image: "/images/iso-compliance-standards.jpg" },
  { icon: Award, title: "Built for reliability", text: "Consistent standards help creators and businesses collaborate with confidence.", tone: "green", image: "/images/performance.jpg" },
  { icon: Users, title: "Verified & genuine", text: "We promote authentic creators, businesses, and collaborations.", tone: "violet", image: "/images/biometric-security.jpg" },
  { icon: LockKeyhole, title: "Privacy first", text: "We respect your privacy and keep your information confidential.", tone: "amber", image: "/images/data-protection.jpg" },
  { icon: Headset, title: "Dedicated support", text: "Our team is here to help whenever you need assistance.", tone: "teal", image: "/images/team-support.jpg" },
];

const protections = [
  {
    icon: LockKeyhole,
    title: "Privacy by design",
    text: "We collect only the information needed to operate and improve the platform, and use appropriate controls to keep it protected.",
  },
  {
    icon: Users,
    title: "Authentic communities",
    text: "We use verification and review practices to discourage impersonation, spam, and misleading activity.",
  },
  {
    icon: Headset,
    title: "Human support",
    text: "Specialist teams review sensitive reports and can guide users through account, payment, or safety issues.",
  },
];

const audiences = [
  { icon: UserRound, title: "Creators", className: "teal" },
  { icon: Megaphone, title: "Influencers", className: "blue" },
  { icon: GraduationCap, title: "Educators", className: "green" },
  { icon: Store, title: "Businesses", className: "amber" },
  { icon: Tag, title: "Brands", className: "violet" },
];

const reportingSteps = [
  {
    number: "1",
    title: "Share what happened",
    text: "Use the report button or email our safety team.",
  },
  {
    number: "2",
    title: "We review the context",
    text: "A trained team assesses the report against our policies.",
  },
  {
    number: "3",
    title: "We take appropriate action",
    text: "Outcomes may include guidance, safeguards, or account action.",
  },
];

export default function Trust() {
  const mainRef = useRef(null);
  usePageScrollAnimations(mainRef);

  return (
    <main className="trust-page" ref={mainRef}>
      <PageHero
        image="/images/biometric-security.jpg"
        id="trust"
        eyebrowIcon={ShieldCheck}
        eyebrow="Trust & Safety"
        title={
          <>
            Your trust is at the heart of <em>Meevano.</em>
          </>
        }
        description="We bring people and opportunities together through a platform designed for safety, transparency, and dependable collaboration."
        actionLabel="Learn how we help"
        actionHref="#reporting"
        panelIcon={ShieldCheck}
        statusIcon={CheckCircle2}
        statusTitle="Protected by design"
        statusSubtitle="Privacy & safety controls"
        highlights={[
          { label: "Security", value: "SSL & Backups", tone: "teal" },
          { label: "Privacy", value: "Confidential", tone: "indigo" },
          { label: "Safety Team", value: "Human Review", tone: "emerald" },
        ]}
      />

      <section className="trust-overview" aria-label="Trust commitments" data-stagger-grid>
        {pillars.map(({ icon, title, text, tone, image }) => (
          <FeatureCard
            key={title}
            icon={icon}
            title={title}
            description={text}
            tone={tone}
            image={image}
          />
        ))}
      </section>

      <section className="trust-commitments">
        <div className="trust-commitments__inner">
          <SectionHeading
            eyebrow="How we protect you"
            title="Safety you can understand and trust"
            description="Our approach combines thoughtful platform controls with clear processes and responsive people."
          />
          <div className="trust-commitments__grid" data-stagger-grid>
            {protections.map(({ icon: Icon, title, text }, index) => (
              <article className="commitment-card" key={title} data-stagger-item>
                <div className="commitment-card__number">0{index + 1}</div>
                <Icon size={30} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="trust-audiences">
        <div className="trust-audiences__copy" data-reveal-up>
          <span>Built for community</span>
          <h2>One trusted place for many ways to grow</h2>
        </div>
        <div className="trust-audiences__grid" data-stagger-grid>
          {audiences.map(({ icon: Icon, title, className }) => (
            <div className={`audience-card is-${className}`} key={title} data-stagger-item>
              <Icon size={26} aria-hidden="true" />
              <span>{title}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="trust-reporting" id="reporting">
        <div className="trust-reporting__inner">
          <div className="trust-reporting__copy" data-reveal-up>
            <span>Report responsibly</span>
            <h2>If something doesn&apos;t feel right, tell us.</h2>
            <p>
              Reports are reviewed carefully. Please include relevant details,
              such as usernames, links, dates, and screenshots, when safe to share.
            </p>
          </div>

          <div className="trust-reporting__steps" data-stagger-grid>
            {reportingSteps.map(({ number, title, text }) => (
              <div className="report-step" key={number} data-stagger-item>
                <span>{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ViewportSection minHeight={260}>
        <CtaBanner
          id="contact"
          icon={MessageSquareWarning}
          title="Have a trust or safety concern?"
          description="Our team takes every report seriously."
          email="joinmeevano@gmail.com"
          actionLabel="Report a concern"
          actionHref="mailto:joinmeevano@gmail.com"
          variant="slate"
        />
      </ViewportSection>
    </main>
  );
}
