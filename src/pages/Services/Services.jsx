import { lazy, useRef, useState } from "react";
import {
  Activity,
  BarChart3,
  BookOpen,
  Briefcase,
  Calendar,
  CheckCircle2,
  CreditCard,
  Database,
  FileText,
  Globe,
  Grid2X2,
  HardDriveDownload,
  Layers,
  LayoutTemplate,
  Lock,
  Mail,
  Megaphone,
  Monitor,
  Palette,
  RefreshCw,
  Search,
  Server,
  Share2,
  ShoppingBag,
  Sparkles,
  Store,
  Target,
  UserRound,
  Users,
  Wrench,
} from "lucide-react";
import FeatureCard from "../../components/ui/FeatureCard/FeatureCard";
import PageHero from "../../components/ui/PageHero/PageHero";
import ProgressiveGrid from "../../components/ui/ProgressiveGrid/ProgressiveGrid";
import SectionHeading from "../../components/ui/SectionHeading/SectionHeading";
import ViewportSection from "../../components/ui/ViewportSection/ViewportSection";
import { useLenis } from "../../components/motion/lenisContext";
import { usePageScrollAnimations } from "../../utils/gsapAnimations";
import "./Services.scss";

const CapabilityShowcase = lazy(() =>
  import("../../components/ui/CapabilityShowcase/CapabilityShowcase")
);
const CtaBanner = lazy(() => import("../../components/ui/CtaBanner/CtaBanner"));

const categories = [
  {
    id: "website-development",
    label: "Website Development",
    eyebrow: "01 · Website Development",
    title: "Websites tailored to your brand and goals",
    description:
      "From personal hubs and portfolios to full business and e-commerce storefronts.",
    surface: "is-mint",
    items: [
      { icon: UserRound, title: "Personal Website Creation", description: "A dedicated home on the web for your bio, links, work, and story.", tone: "teal", image: "/images/home-bg.jpg" },
      { icon: Briefcase, title: "Professional Portfolio Websites", description: "Showcase case studies, credentials, and projects with clarity.", tone: "blue", image: "/images/professional-portfolio-websites.jpg" },
      { icon: Megaphone, title: "Creator & Influencer Websites", description: "Media kits, brand collaborations, and audience hubs in one place.", tone: "indigo", image: "/images/creator-influencer-websites.png" },
      { icon: Monitor, title: "Business Websites", description: "Credible, responsive company sites built to convert visitors.", tone: "teal", image: "/images/business-websites.jpg" },
      { icon: ShoppingBag, title: "E-commerce Websites", description: "Clean product catalogs and smooth checkout experiences.", tone: "amber", image: "/images/ecommerce-websites.jpg" },
      { icon: LayoutTemplate, title: "Landing Page Development", description: "Focused campaign pages engineered for clear action.", tone: "pink", image: "/images/landing-page-development.jpg" },
      { icon: FileText, title: "Blog & Content Websites", description: "Structured editorial publishing designed for readability and SEO.", tone: "green", image: "/images/personal-blog.jpg" },
    ],
  },
  {
    id: "website-management",
    label: "Website Management",
    eyebrow: "02 · Website Management",
    title: "Reliable hosting, security, and ongoing care",
    description:
      "We keep your site fast, protected, and up to date so you can focus on your work.",
    surface: "is-white",
    items: [
      { icon: Server, title: "Website Hosting", description: "Fast, dependable hosting configured for modern web apps.", tone: "blue", image: "/images/home-bg2.jpg" },
      { icon: Globe, title: "Domain Management", description: "DNS configuration, renewals, and custom domain setup.", tone: "teal", image: "/images/domain-management.jpg" },
      { icon: Wrench, title: "Website Maintenance", description: "Routine health checks and proactive issue resolution.", tone: "purple", image: "/images/website-maintenance.jpg" },
      { icon: RefreshCw, title: "Website Updates", description: "Timely content, layout, and dependency updates when you need them.", tone: "cyan", image: "/images/modern-website-design.jpg" },
      { icon: Lock, title: "Website Security", description: "SSL certificates, access safeguards, and vulnerability protection.", tone: "green", image: "/images/website-security-monitoring.jpg" },
      { icon: Activity, title: "Performance Optimization", description: "Asset tuning and caching for quick, responsive page loads.", tone: "amber", image: "/images/performance.jpg" },
      { icon: HardDriveDownload, title: "Backup & Recovery", description: "Automated backups and reliable restore points for peace of mind.", tone: "violet", image: "/images/backup-recovery.jpg" },
    ],
  },
  {
    id: "branding-growth",
    label: "Branding & Growth",
    eyebrow: "03 · Branding & Growth",
    title: "Stand out and get discovered",
    description:
      "Cohesive visual identity paired with search visibility and conversion insights.",
    surface: "is-mint",
    items: [
      { icon: Sparkles, title: "Personal Branding", description: "Positioning and digital presentation tailored to your voice.", tone: "pink", image: "/images/personal-brands.jpg" },
      { icon: Palette, title: "Brand Identity Design", description: "Color systems, typography, and visual assets that stay consistent.", tone: "indigo", image: "/images/brand-identity.jpg" },
      { icon: Search, title: "SEO Optimization", description: "Semantic structure, metadata, and search-ready pages.", tone: "green", image: "/images/seo-analysis.jpg" },
      { icon: BarChart3, title: "Website Analytics", description: "Clear visibility into traffic, engagement, and top content.", tone: "blue", image: "/images/live-monitoring.jpg" },
      { icon: Target, title: "Conversion Optimization", description: "Refined user journeys that turn visitors into enquiries.", tone: "amber", image: "/images/conversion-optimization.jpg" },
      { icon: BookOpen, title: "Content Management", description: "Organized workflows for updating pages, media, and articles.", tone: "teal", image: "/images/content-management.jpg" },
    ],
  },
  {
    id: "business-engagement",
    label: "Business & Engagement",
    eyebrow: "04 · Business & Engagement",
    title: "Connect with leads, clients, and customers",
    description:
      "Integrated tools for bookings, newsletters, payments, and relationship management.",
    surface: "is-white",
    items: [
      { icon: Users, title: "Customer Relationship Management (CRM)", description: "Keep client details, interactions, and follow-ups organized.", tone: "teal", image: "/images/crm.jpg" },
      { icon: Database, title: "Contact & Lead Management", description: "Capture enquiries cleanly and track every opportunity.", tone: "blue", image: "/images/contact-lead-management.jpg" },
      { icon: Calendar, title: "Appointment Booking Integration", description: "Let clients schedule consultations and sessions seamlessly.", tone: "green", image: "/images/appointment-booking.jpg" },
      { icon: Mail, title: "Newsletter Integration", description: "Grow your subscriber list and connect email campaigns.", tone: "violet", image: "/images/messaging-newsletter.jpg" },
      { icon: Share2, title: "Social Media Integration", description: "Unify your social channels with your primary web presence.", tone: "pink", image: "/images/creators.jpg" },
      { icon: CreditCard, title: "Payment Gateway Integration", description: "Accept payments securely for services and digital offerings.", tone: "amber", image: "/images/ecommerce-development.jpg" },
      { icon: Store, title: "E-commerce Management", description: "Manage products, orders, and storefront updates smoothly.", tone: "orange", image: "/images/ecommerce-management.jpg" },
    ],
  },
];

export default function Services() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const catalogTopRef = useRef(null);
  const mainRef = useRef(null);
  const lenis = useLenis();

  usePageScrollAnimations(mainRef, [selectedCategory]);

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
    window.requestAnimationFrame(() => {
      if (!catalogTopRef.current) return;
      const headerOffset = window.innerWidth <= 768 ? 68 : 148;
      if (lenis) {
        lenis.scrollTo(catalogTopRef.current, { offset: -headerOffset, duration: 0.9 });
      } else {
        const top =
          catalogTopRef.current.getBoundingClientRect().top +
          window.scrollY -
          headerOffset;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      }
    });
  };

  const visibleCategories =
    selectedCategory === "all"
      ? categories
      : categories.filter((cat) => cat.id === selectedCategory);

  return (
    <main className="services-page" ref={mainRef}>
      <PageHero
        image="/images/fully-managed-services.jpg"
        eyebrowIcon={Grid2X2}
        eyebrow="Our Services"
        title={
          <>
            Beyond websites. Complete <em>digital management.</em>
          </>
        }
        description="From UI/UX design, development, domains, hosting, and server management to SEO, product listings, and CRM—we manage your entire digital ecosystem."
        actionLabel="Browse catalog"
        actionHref="#service-catalog"
        panelIcon={Layers}
        statusIcon={CheckCircle2}
        statusTitle="Fully managed services"
        statusSubtitle="Built, hosted, secured & supported"
        highlights={[
          { label: "Web & UI/UX", value: "Custom Built", tone: "teal" },
          { label: "Hosting & SSL", value: "Managed", tone: "indigo" },
          { label: "SEO & CRM", value: "Integrated", tone: "emerald" },
        ]}
      />

      <section
        className="services-filter-bar"
        id="service-catalog"
        aria-label="Filter service categories"
      >
        <div className="services-filter-bar__inner">
          <div className="services-filter-bar__pills" role="tablist" aria-label="Service categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              className={`filter-pill${selectedCategory === "all" ? " is-active" : ""}`}
              onClick={() => handleCategorySelect("all")}
            >
              All Services (27)
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                className={`filter-pill${selectedCategory === cat.id ? " is-active" : ""}`}
                onClick={() => handleCategorySelect(cat.id)}
              >
                {cat.label} ({cat.items.length})
              </button>
            ))}
          </div>
        </div>
      </section>

      <div ref={catalogTopRef} />
      {visibleCategories.map((category, catIndex) => {
        const sectionEl = (
          <section
            className={`services-category ${category.surface}`}
            id={category.id}
            key={category.id}
            aria-label={category.label}
          >
            <div className="services-category__inner">
              <SectionHeading
                eyebrow={category.eyebrow}
                title={category.title}
                description={category.description}
              />
              <ProgressiveGrid
                items={category.items}
                initialCount={4}
                batchSize={4}
                className="services-category__grid"
                data-stagger-grid
                renderItem={({ icon, title, description, tone, image }) => (
                  <FeatureCard
                    key={title}
                    icon={icon}
                    title={title}
                    description={description}
                    tone={tone}
                    image={image}
                  />
                )}
              />
            </div>
          </section>
        );

        return catIndex === 0 || selectedCategory !== "all" ? (
          sectionEl
        ) : (
          <ViewportSection key={category.id} minHeight={380}>
            {sectionEl}
          </ViewportSection>
        );
      })}

      <ViewportSection minHeight={480}>
        <CapabilityShowcase />
      </ViewportSection>

      <ViewportSection minHeight={260}>
        <CtaBanner
          eyebrow="Ready to begin?"
          title="Let's build your digital presence."
          description="Tell us which services you need and our team will help you get started."
          email="joinmeevano@gmail.com"
          actionLabel="Contact our team"
          actionHref="/information"
        />
      </ViewportSection>
    </main>
  );
}
