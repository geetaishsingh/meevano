import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import HeroBackdrop from "../HeroBackdrop/HeroBackdrop";
import SmartLink from "../SmartLink/SmartLink";
import "./PageHero.scss";

const defaultHighlights = [
  { label: "Managed Setup", value: "End-to-end", tone: "teal" },
  { label: "Reliability", value: "Monitored", tone: "indigo" },
  { label: "Support", value: "Dedicated", tone: "emerald" },
];

/**
 * Shared Mobbin-inspired split hero used across Services, Business, Information, Legal, and Trust pages.
 */
export default function PageHero({
  id,
  eyebrowIcon: EyebrowIcon,
  eyebrow,
  title,
  description,
  actionLabel,
  actionHref,
  panelIcon: PanelIcon,
  statusIcon: StatusIcon = CheckCircle2,
  statusTitle,
  statusSubtitle,
  highlights = defaultHighlights,
}) {
  return (
    <section className="ui-page-hero" id={id}>
      <div className="ui-page-hero__inner">
        <div className="ui-page-hero__content">
          <div className="ui-page-hero__eyebrow">
            {EyebrowIcon && <EyebrowIcon size={15} aria-hidden="true" />}
            <span>{eyebrow}</span>
          </div>
          <h1>{title}</h1>
          <p>{description}</p>
          {actionLabel && actionHref && (
            <SmartLink className="btn btn-primary ui-page-hero__action" to={actionHref}>
              <span>{actionLabel}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </SmartLink>
          )}
          <ul className="ui-page-hero__checks" aria-label="Meevano benefits">
            <li><Zap size={15} aria-hidden="true" />Fully Managed</li>
            <li><ShieldCheck size={15} aria-hidden="true" />Secure &amp; Reliable</li>
            <li><TrendingUp size={15} aria-hidden="true" />Growth Focused</li>
          </ul>
        </div>

        <div className="ui-page-hero__showcase" aria-hidden="true">
          <HeroBackdrop className="ui-page-hero__m" />

          <div className="hero-deck">
            <div className="hero-deck__main">
              <div className="hero-deck__bar">
                <div className="dots"><i /><i /><i /></div>
                <span className="hero-deck__url">meevano.studio</span>
                <span className="hero-deck__pulse" />
              </div>

              <div className="hero-deck__body">
                <div className="hero-deck__head">
                  <div className="hero-deck__emblem">
                    {PanelIcon && <PanelIcon size={24} strokeWidth={1.85} />}
                  </div>
                  <div className="hero-deck__title">
                    <strong>{statusTitle || eyebrow}</strong>
                    <span>{statusSubtitle || "Complete Digital Management"}</span>
                  </div>
                </div>

                <div className="hero-deck__tiles">
                  {highlights.map((item) => (
                    <div
                      className={`deck-tile tone-${item.tone}`}
                      key={item.label}
                    >
                      <span>{item.label}</span>
                      <strong>{item.value}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="hero-deck__float-top">
              <Sparkles size={13} />
              <span>{eyebrow}</span>
            </div>

            {statusTitle && (
              <div className="hero-deck__badge">
                <span className="badge-icon">
                  <StatusIcon size={16} />
                </span>
                <div>
                  <strong>Meevano Managed</strong>
                  <span>Active &amp; Monitored</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
