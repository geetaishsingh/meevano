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
import "./Information.scss";

const supportItems = [
    { icon: MessageCircle, title: "FAQs", text: "Find quick answers to common questions.", href: "/faqs", tone: "violet" },
    { icon: BookOpen, title: "Help Center", text: "Browse guides, tutorials, and helpful resources.", href: "/help-center", tone: "teal" },
    { icon: Phone, title: "Contact Us", text: "Reach out to our team for any query or assistance.", href: "/contact", tone: "blue" },
    { icon: MessageCircle, title: "WhatsApp Support", text: "Get instant help and quick responses.", href: "/whatsapp-support", tone: "green" },
    { icon: Mail, title: "Email Support", text: "Send us an email and our team will get back to you.", href: "mailto:support@gowithus.com", tone: "violet" },
    { icon: CalendarCheck, title: "Book a Consultation", text: "Schedule a one-on-one session with our experts.", href: "/consultation", tone: "teal" },
    { icon: FilePenLine, title: "Submit an Enquiry", text: "Have a question or request? Send us your enquiry.", href: "/submit-enquiry", tone: "blue" },
    { icon: Settings, title: "Technical Support", text: "Get expert help for technical issues and setup.", href: "/technical-support", tone: "violet" },
    { icon: AlertTriangle, title: "Report a Problem", text: "Let us know about an issue so we can address it.", href: "/report-problem", tone: "orange" },
    { icon: Star, title: "Feedback & Suggestions", text: "Share your ideas to help us improve Meevano.", href: "/feedback", tone: "pink" },
    { icon: Rocket, title: "Getting Started Guide", text: "A simple guide to start using Meevano step by step.", href: "/getting-started", tone: "teal" },
    { icon: Layers, title: "Blog & Resources", text: "Read articles, tips, and useful resources.", href: "/blog", tone: "blue" },
];

const popularTopics = [
    { title: "Getting started", text: "Create your account, complete your profile, and explore the platform.", href: "/getting-started" },
    { title: "Account & security", text: "Update account details, reset a password, and protect your profile.", href: "/help-center/account" },
    { title: "Payments & invoices", text: "Understand transactions, billing details, and payment questions.", href: "/help-center/payments" },
    { title: "Campaign collaboration", text: "Learn how proposals, approvals, deliverables, and feedback work.", href: "/help-center/campaigns" },
    { title: "Privacy & safety", text: "Find guidance on reports, privacy controls, and platform safety.", href: "/trust" },
    { title: "Troubleshooting", text: "Resolve common sign-in, loading, notification, and technical issues.", href: "/technical-support" },
];

const Information = () => (
    <main className="info-page">
        <section className="info-hero">
            <div className="info-hero-content">
                <div className="hero-eyebrow"><Headset size={18} />Information & support</div>
                <h1>Help when you need it.</h1>
                <p>Find clear answers, explore practical resources, and connect with the right team to get the support you need. Whether you have questions, need technical assistance, or want guidance about our services, we're here to make your Meevano experience simple, smooth, and hassle-free.</p>
                <a className="hero-action" href="#support-options">Explore support<ArrowRight size={18} /></a>
            </div>
            <div className="hero-panel" aria-hidden="true">
                <div className="panel-grid" />
                <div className="hero-mark"><Headset size={72} strokeWidth={1.6} /></div>
                <div className="support-status">
                    <MessageCircle size={19} />
                    <div><strong>Support, made simple</strong><span>Guides and people ready to help</span></div>
                </div>
            </div>
        </section>

        <section className="support-section" id="support-options" aria-label="Support options">
            <div className="section-heading">
                <span>How can we help?</span>
                <h2>Choose the support that fits</h2>
                <p>Start with a resource, send a request, or speak directly with our team.</p>
            </div>
            <div className="support-start">
                <a href="/getting-started" className="start-card">
                    <Rocket size={24} />
                    <div><span>New to Meevano?</span><strong>Follow the getting started guide</strong></div>
                    <ArrowRight size={18} />
                </a>
                <a href="/help-center" className="start-card">
                    <BookOpen size={24} />
                    <div><span>Looking for an answer?</span><strong>Browse the help center</strong></div>
                    <ArrowRight size={18} />
                </a>
                <a href="/contact" className="start-card">
                    <Headset size={24} />
                    <div><span>Need personal help?</span><strong>Contact the support team</strong></div>
                    <ArrowRight size={18} />
                </a>
            </div>
            <div className="info-cards">
                {supportItems.map(({ icon: Icon, title, text, href, tone }) => (
                    <a href={href} className="info-card" key={title}>
                        <div className={`info-card-icon ${tone}`}><Icon size={25} /></div>
                        <div className="info-card-content"><h3>{title}</h3><p>{text}</p></div>
                        <ArrowRight className="info-card-arrow" size={18} />
                    </a>
                ))}
            </div>
        </section>

        <section className="popular-section" aria-labelledby="popular-heading">
            <div className="popular-heading">
                <div>
                    <span>Quick answers</span>
                    <h2 id="popular-heading">Popular topics</h2>
                </div>
                <p>Browse the questions people ask most often.</p>
            </div>
            <div className="popular-grid">
                {popularTopics.map(({ title, text, href }) => (
                    <a className="popular-card" href={href} key={title}>
                        <BookOpen size={22} />
                        <div>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </div>
                        <ArrowRight size={18} />
                    </a>
                ))}
            </div>
        </section>

    

        <section className="support-promises" aria-label="Support service information">
            <article>
                <Clock3 size={27} />
                <div><h3>Response times</h3><p>Requests are prioritized by urgency. We will aim to respond as soon as possible.</p></div>
            </article>
            <article>
                <ShieldCheck size={27} />
                <div><h3>Secure sharing</h3><p>Only share the details needed to resolve your request. Avoid passwords and sensitive data.</p></div>
            </article>
            <article>
                <Headset size={27} />
                <div><h3>Human assistance</h3><p>Our support team can help with account, platform, payment, and safety questions.</p></div>
            </article>
        </section>

        <section className="updates-section">
            <div className="updates-copy">
                <span>Stay informed</span>
                <h2>News &amp; Updates</h2>
                <p>Learn about new features, services, and important platform announcements.</p>
            </div>
            <a href="/news" className="updates-action">View updates<ArrowRight size={18} /></a>
        </section>

        <section className="support-team">
            <div className="team-icon"><Headset size={34} /></div>
            <div className="team-content">
                <span>Still need help?</span>
                <h2>Our support team is ready.</h2>
                <p>A dedicated team is available to help you resolve questions and issues.</p>
            </div>
            <a href="/support" className="team-button">Get support now<ArrowRight size={18} /></a>
        </section>
    </main>
);

export default Information;
