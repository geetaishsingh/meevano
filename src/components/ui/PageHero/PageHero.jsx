import { ArrowRight } from "lucide-react";
import SmartLink from "../SmartLink/SmartLink";
import "./PageHero.scss";

/**
 * Shared Mobbin-inspired split hero used across Information, Legal, Trust, Services, and Business pages.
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
  statusIcon: StatusIcon,
  statusTitle,
  statusSubtitle,
}) {
  return (
    <section className="ui-page-hero" id={id}>
      <div className="ui-page-hero__content">
        <div className="ui-page-hero__eyebrow">
          {EyebrowIcon && <EyebrowIcon size={17} aria-hidden="true" />}
          <span>{eyebrow}</span>
        </div>
        <h1>{title}</h1>
        <p>{description}</p>
        {actionLabel && actionHref && (
          <SmartLink className="btn btn-outline-pill ui-page-hero__action" to={actionHref}>
            <span>{actionLabel}</span>
            <ArrowRight size={17} aria-hidden="true" />
          </SmartLink>
        )}
      </div>

      <div className="ui-page-hero__panel" aria-hidden="true">
        <div className="ui-page-hero__grid" />
        <div className="ui-page-hero__mark">
          {PanelIcon && <PanelIcon size={64} strokeWidth={1.6} />}
        </div>
        {statusTitle && (
          <div className="ui-page-hero__status">
            {StatusIcon && <StatusIcon size={19} />}
            <div>
              <strong>{statusTitle}</strong>
              {statusSubtitle && <span>{statusSubtitle}</span>}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
