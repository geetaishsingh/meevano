import {
    ArrowRight,
    BookOpen,
    Copyright,
    Cookie,
    FileText,
    Handshake,
    Headset,
    Layers,
    LockKeyhole,
    Mail,
    Scale,
    ShieldAlert,
    ShieldCheck,
} from "lucide-react";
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

const Legal = () => (
    <main className="legal-page">
        <section className="legal-hero">
            <div className="hero-content">
                <div className="hero-eyebrow"><Scale size={18} />Legal</div>
                <h1>Clear information. Fair expectations.</h1>
                <p>Understand the policies that keep Meevano safe, transparent, and dependable for everyone.</p>
                <a className="hero-action" href="#legal-policies">Explore policies<ArrowRight size={18} /></a>
            </div>
            <div className="hero-panel" aria-hidden="true">
                <div className="panel-grid" />
                <div className="hero-mark"><Scale size={72} strokeWidth={1.6} /></div>
                <div className="legal-status">
                    <ShieldCheck size={19} />
                    <div><strong>Transparent by design</strong><span>Policies for a trusted platform</span></div>
                </div>
            </div>
        </section>

        <section className="legal-policies" id="legal-policies" aria-label="Legal policies">
            <div className="section-heading">
                <span>Policies & documents</span>
                <h2>Everything you need, in one place</h2>
                <p>Review the terms and protections that apply to using Meevano.</p>
            </div>
            <div className="legal-cards">
                {policies.map(({ icon: Icon, title, text, tone }) => (
                    <article className="legal-card" key={title}>
                        <div className={`card-icon ${tone}`}><Icon size={27} /></div>
                        <div className="card-copy"><h3>{title}</h3><p>{text}</p></div>
                    </article>
                ))}
            </div>
        </section>

        <section className="compliance-banner">
            <div className="compliance-title">
                <BookOpen size={38} />
                <div><span>Our commitment</span><h2>Legal Compliance</h2></div>
            </div>
            <p>Meevano operates in accordance with applicable laws, regulations, and industry standards to support a secure and fair experience.</p>
        </section>

        <section className="legal-contact" id="legal-contact">
            <div className="contact-icon"><Headset size={34} /></div>
            <div className="contact-message">
                <span>Legal support</span>
                <h2>Need legal assistance?</h2>
                <p>Our team is available to help with policy questions or concerns.</p>
            </div>
            <div className="contact-email"><Mail size={20} /><a href="mailto:legal@gowithus.com">legal@gowithus.com</a></div>
            <a href="mailto:legal@gowithus.com" className="contact-btn">Contact legal team<ArrowRight size={18} /></a>
        </section>
    </main>
);

export default Legal;
