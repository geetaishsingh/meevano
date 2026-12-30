import { useRef } from "react";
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
import CtaBanner from "../../components/ui/CtaBanner/CtaBanner";
import FeatureCard from "../../components/ui/FeatureCard/FeatureCard";
import PageHero from "../../components/ui/PageHero/PageHero";
import SectionHeading from "../../components/ui/SectionHeading/SectionHeading";
import { editorialImages } from "../../utils/visualImages";
import { usePageScrollAnimations } from "../../utils/gsapAnimations";
import "./Legal.scss";

const policies = [
  { icon: FileText, title: "Terms & Conditions", text: "The rules and conditions for using Meevano and its services.", tone: "blue" },
  { icon: ShieldCheck, title: "Privacy Policy", text: "How we collect, use, and protect your personal information.", tone: "green" },
  { icon: Cookie, title: "Cookie Policy", text: "Information about cookies and similar technologies we use.", tone: "amber" },
  { icon: Copyright, title: "Copyright Policy", text: "Guidelines for content ownership, permissions, and use.", tone: "violet" },
  { icon: Scale, title: "Terms of Service", text: "Service rules, user responsibilities, and acceptable use.", tone: "teal" },
  { icon: Layers, title: "Intellectual Property", text: "Our trademarks, brand assets, and content protections.", tone: "blue" },
  { icon: ShieldAlert, title: "Disclaimer", text: "Important limitations, responsibilities, and notices.", tone: "pink" },
  { icon: Handshake, title: "Refund & Cancellation", text: "Our policies for refunds, cancellations, and service changes.", tone: "orange" },
  { icon: LockKeyhole, title: "Data Protection", text: "Measures we take to keep your personal data safe and secure.", tone: "violet" },
];

export default function Legal() {
  const mainRef = useRef(null);
  usePageScrollAnimations(mainRef);

  return (
    <main className="legal-page" ref={mainRef}>
      <PageHero
        image="/images/showcase-brand.jpg"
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
          <div className="legal-policies__grid" data-stagger-grid>
            {policies.map(({ icon, title, text, tone }, index) => (
              <FeatureCard
                key={title}
                icon={icon}
                title={title}
                description={text}
                tone={tone}
                image={editorialImages[index % editorialImages.length]}
              />
            ))}
          </div>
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
    </main>
  );
}
