import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import SmartLink from "../SmartLink/SmartLink";
import "./PageHero.scss";

const defaultHighlights = [
  { label: "Managed Setup", value: "End-to-end", tone: "teal" },
  { label: "Reliability", value: "Monitored", tone: "indigo" },
  { label: "Support", value: "Dedicated", tone: "emerald" },
];

/**
 * Shared visual-first hero used across Services, Business, Information, Legal, and Trust pages.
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
  image = "/images/hero-studio.jpg",
}) {
  return (
    <section className="ui-page-hero" id={id}>
      <div className="ui-page-hero__glow" aria-hidden="true" />
      <div className="ui-page-hero__inner">
        <div className="ui-page-hero__content">
          <div className="ui-page-hero__eyebrow">
            {EyebrowIcon && <EyebrowIcon size={14} aria-hidden="true" />}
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
          <div className="hero-photo-stage">
            <img
              src={image}
              alt=""
              fetchPriority="high"
              className="hero-photo-stage__img"
            />
            <div className="hero-photo-stage__scrim" />

            <div className="hero-photo-stage__badge">
              <Sparkles size={13} />
              <span>{eyebrow}</span>
            </div>

            <div className="hero-photo-stage__glass">
              <div className="hero-photo-stage__head">
                <div className="hero-photo-stage__emblem">
                  {PanelIcon ? <PanelIcon size={20} /> : <StatusIcon size={20} />}
                </div>
                <div>
                  <strong>{statusTitle || eyebrow}</strong>
                  <span>{statusSubtitle || "Complete Digital Management"}</span>
                </div>
              </div>

              <div className="hero-photo-stage__tiles">
                {highlights.map((item) => (
                  <div className={`stage-tile tone-${item.tone}`} key={item.label}>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
