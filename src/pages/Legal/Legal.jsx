import { lazy, useRef } from "react";
import {
  BookOpen,
  Cookie,
  Copyright,
  FileText,
  Handshake,
  Headset,
  Layers,
  LockKeyhole,
  Scale,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import FeatureCard from "../../components/ui/FeatureCard/FeatureCard";
import PageHero from "../../components/ui/PageHero/PageHero";
import ProgressiveGrid from "../../components/ui/ProgressiveGrid/ProgressiveGrid";
import SectionHeading from "../../components/ui/SectionHeading/SectionHeading";
import ViewportSection from "../../components/ui/ViewportSection/ViewportSection";
import { usePageScrollAnimations } from "../../utils/gsapAnimations";
import "./Legal.scss";

const CtaBanner = lazy(() => import("../../components/ui/CtaBanner/CtaBanner"));

const policies = [
  { icon: FileText, title: "Terms & Conditions", text: "The rules and conditions for using Meevano and its services.", tone: "blue", image: "/images/terms-conditions.jpg" },
  { icon: ShieldCheck, title: "Privacy Policy", text: "How we collect, use, and protect your personal information.", tone: "green", image: "/images/privacy-policy.jpg" },
  { icon: Cookie, title: "Cookie Policy", text: "Information about cookies and similar technologies we use.", tone: "amber", image: "/images/cookie-policy.jpg" },
  { icon: Copyright, title: "Copyright Policy", text: "Guidelines for content ownership, permissions, and use.", tone: "violet", image: "/images/copyrights.jpg" },
  { icon: Scale, title: "Terms of Service", text: "Service rules, user responsibilities, and acceptable use.", tone: "teal", image: "/images/terms-of-service.jpg" },
  { icon: Layers, title: "Intellectual Property", text: "Our trademarks, brand assets, and content protections.", tone: "blue", image: "/images/intellectual-property.jpg" },
  { icon: ShieldAlert, title: "Disclaimer", text: "Important limitations, responsibilities, and notices.", tone: "pink", image: "/images/disclaimers.jpg" },
  { icon: Handshake, title: "Refund & Cancellation", text: "Our policies for refunds, cancellations, and service changes.", tone: "orange", image: "/images/refund-cancellation.jpg" },
  { icon: LockKeyhole, title: "Data Protection", text: "Measures we take to keep your personal data safe and secure.", tone: "violet", image: "/images/data-protection.jpg" },
];

export default function Legal() {
  const mainRef = useRef(null);
  usePageScrollAnimations(mainRef);

  return (
    <main className="legal-page" ref={mainRef}>
      <PageHero
        image="/images/iso-compliance-standards.jpg"
        eyebrowIcon={Scale}
        eyebrow="Legal"
        title={
          <>
            Clear information. <em>Fair expectations.</em>
          </>
        }
        description="Understand the policies that keep Meevano safe, transparent, and dependable for everyone."
        actionLabel="Explore policies"
        actionHref="#legal-policies"
        panelIcon={Scale}
        statusIcon={ShieldCheck}
        statusTitle="Transparent by design"
        statusSubtitle="Policies for a trusted platform"
        highlights={[
          { label: "Documents", value: "9 Policies", tone: "teal" },
          { label: "Data Safety", value: "Protected", tone: "indigo" },
          { label: "Standards", value: "Compliant", tone: "emerald" },
        ]}
      />

      <section className="legal-policies" id="legal-policies" aria-label="Legal policies">
        <div className="legal-policies__inner">
          <SectionHeading
            eyebrow="Policies & documents"
            title="Everything you need, in one place"
            description="Review the terms and protections that apply to using Meevano."
          />
          <ProgressiveGrid
            items={policies}
            initialCount={6}
            batchSize={3}
            className="legal-policies__grid"
            data-stagger-grid
            renderItem={({ icon, title, text, tone, image }) => (
              <FeatureCard
                key={title}
                icon={icon}
                title={title}
                description={text}
                tone={tone}
                image={image}
              />
            )}
          />
        </div>
      </section>

      <section className="compliance-banner" id="compliance" data-reveal-up>
        <div className="compliance-banner__title">
          <BookOpen size={36} aria-hidden="true" />
          <div>
            <span>Our commitment</span>
            <h2>Legal Compliance</h2>
          </div>
        </div>
        <p>
          Meevano operates in accordance with applicable laws, regulations, and
          industry standards to support a secure and fair experience.
        </p>
      </section>

      <ViewportSection minHeight={260}>
        <CtaBanner
        id="legal-contact"
        icon={Headset}
        eyebrow="Legal support"
        title="Need legal assistance?"
        description="Our team is available to help with policy questions or concerns."
        email="joinmeevano@gmail.com"
        actionLabel="Contact legal team"
        actionHref="mailto:joinmeevano@gmail.com"
        variant="slate"
      />
      </ViewportSection>
    </main>
  );
}
