import React from "react";
import {
    ArrowRight,
    Award,
    CheckCircle2,
    Eye,
    GraduationCap,
    Handshake,
    Headset,
    LockKeyhole,
    Mail,
    Megaphone,
    MessageSquareWarning,
    ShieldCheck,
    Star,
    Store,
    Tag,
    TrendingUp,
    UserRound,
    Users,
} from "lucide-react";

const pillars = [
    {
        icon: ShieldCheck,
        title: "Safe & secure",
        text: "Account safeguards and platform controls help protect every interaction.",
    },
    {
        icon: Eye,
        title: "Clear & transparent",
        text: "Straightforward policies explain how decisions are made and actions are handled.",
    },
    {
        icon: Award,
        title: "Built for reliability",
        text: "Consistent standards help creators and businesses collaborate with confidence.",
    },
    {
        icon: Users,
        title: "Verified & genuine",
        text: "We promote authentic creators, businesses, and collaborations.",
    },
    {
        icon: LockKeyhole,
        title: "Privacy first",
        text: "We respect your privacy and keep your information confidential.",
    },
    {
        icon: Headset,
        title: "Dedicated support",
        text: "Our team is here to help whenever you need assistance.",
    },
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

const Trust = () => {
    return (
        <main className="trust-page">
            <section className="trust-hero" id="trust">
                <div className="hero-content">
                    <div className="hero-eyebrow">
                        <ShieldCheck size={18} />
                        Trust & Safety
                    </div>
                    <h1>Your trust is at the heart of Meevano.</h1>
                    <p>
                        We bring people and opportunities together through a platform
                        designed for safety, transparency, and dependable collaboration.
                    </p>
                    <a className="hero-action" href="#reporting">
                        Learn how we help
                        <ArrowRight size={18} />
                    </a>
                </div>

                <div className="hero-panel" aria-hidden="true">
                    <div className="panel-grid" />
                    <div className="hero-mark">
                        <ShieldCheck size={72} strokeWidth={1.7} />
                    </div>
                    <div className="trust-status">
                        <CheckCircle2 size={19} />
                        <div>
                            <strong>Protected by design</strong>
                            <span>Privacy & safety controls</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="trust-overview" aria-label="Trust commitments">
                {pillars.map(({ icon: Icon, title, text }) => (
                    <article className="overview-card" key={title}>
                        <div className="overview-icon">
                            <Icon size={28} />
                        </div>
                        <div>
                            <h2>{title}</h2>
                            <p>{text}</p>
                        </div>
                    </article>
                ))}
            </section>

            <section className="commitments-section">
                <div className="section-heading">
                    <span>How we protect you</span>
                    <h2>Safety you can understand and trust</h2>
                    <p>
                        Our approach combines thoughtful platform controls with clear
                        processes and responsive people.
                    </p>
                </div>
                <div className="commitments-grid">
                    {protections.map(({ icon: Icon, title, text }, index) => (
                        <article className="commitment-card" key={title}>
                            <div className="commitment-number">0{index + 1}</div>
                            <Icon size={34} />
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="stats-section" aria-label="Platform trust statistics">
               
            </section>

            <section className="audiences-section">
                <div className="audiences-copy">
                    <span className="section-label">Built for community</span>
                    <h2>One trusted place for many ways to grow</h2>
                </div>
                <div className="audiences-grid">
                    {audiences.map(({ icon: Icon, title, className }) => (
                        <div className={`audience-card ${className}`} key={title}>
                            <Icon size={29} />
                            <span>{title}</span>
                        </div>
                    ))}
                </div>
            </section>

            <section className="reporting-section" id="reporting">
                <div className="reporting-copy">
                    <span className="section-label">Report responsibly</span>
                    <h2>If something doesn&apos;t feel right, tell us.</h2>
                    <p>
                        Reports are reviewed carefully. Please include relevant details,
                        such as usernames, links, dates, and screenshots, when safe to share.
                    </p>
                </div>
                <div className="reporting-steps">
                    <div className="report-step">
                        <span>1</span>
                        <div>
                            <h3>Share what happened</h3>
                            <p>Use the report button or email our safety team.</p>
                        </div>
                    </div>
                    <div className="report-step">
                        <span>2</span>
                        <div>
                            <h3>We review the context</h3>
                            <p>A trained team assesses the report against our policies.</p>
                        </div>
                    </div>
                    <div className="report-step">
                        <span>3</span>
                        <div>
                            <h3>We take appropriate action</h3>
                            <p>Outcomes may include guidance, safeguards, or account action.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="contact-banner" id="contact">
                <div className="contact-icon">
                    <MessageSquareWarning size={34} />
                </div>
                <div className="contact-copy">
                    <h2>Have a trust or safety concern?</h2>
                    <p>Our team takes every report seriously.</p>
                </div>
                <div className="contact-email">
                    <Mail size={20} />
                    <a href="mailto:trust@gowithus.com">trust@gowithus.com</a>
                </div>
                <a href="mailto:trust@gowithus.com" className="report-btn">
                    Report a concern
                    <ArrowRight size={18} />
                </a>
            </section>
        </main>
    );
};

export default Trust;
