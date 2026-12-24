import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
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
        </div>

        <div className="ui-page-hero__showcase" aria-hidden="true">
          <div className="ui-page-hero__glow" />

          <div className="hero-deck">
            <div className="hero-deck__main">
              <div className="hero-deck__top">
                <span className="hero-deck__tag">
                  <Sparkles size={12} />
                  {eyebrow}
                </span>
                <span className="hero-deck__pulse" />
              </div>

              <div className="hero-deck__emblem">
                {PanelIcon && <PanelIcon size={30} strokeWidth={1.75} />}
              </div>

              <div className="hero-deck__title">
                <strong>{statusTitle || eyebrow}</strong>
                <span>{statusSubtitle || "Complete Digital Management"}</span>
              </div>
            </div>

            <div className="hero-deck__tiles">
              {highlights.map((item, idx) => (
                <div
                  className={`deck-tile tone-${item.tone} is-pos-${idx + 1}`}
                  key={item.label}
                >
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>

            {statusTitle && (
              <div className="hero-deck__badge">
                <StatusIcon size={16} />
                <span>Meevano Managed</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
