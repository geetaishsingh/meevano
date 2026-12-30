import { ArrowRight, Mail } from "lucide-react";
import MagneticWrap from "../../motion/MagneticWrap";
import SmartLink from "../SmartLink/SmartLink";
import "./CtaBanner.scss";

/**
 * Reusable dark-teal / ink call-to-action or contact banner.
 */
export default function CtaBanner({
  id,
  icon: Icon,
  eyebrow,
  title,
  description,
  email,
  actionLabel,
  actionHref,
  variant = "dark",
}) {
  return (
    <section className={`ui-cta-banner is-${variant}`} id={id} data-reveal-up>
      {Icon && (
        <div className="ui-cta-banner__icon" aria-hidden="true">
          <Icon size={28} />
        </div>
      )}

      <div className="ui-cta-banner__copy">
        {eyebrow && <span className="ui-cta-banner__eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>

      <div className="ui-cta-banner__actions">
        {email && (
          <a className="ui-cta-banner__email" href={`mailto:${email}`}>
            <Mail size={18} aria-hidden="true" />
            <span>{email}</span>
          </a>
        )}
        {actionLabel && actionHref && (
          <MagneticWrap strength={0.18}>
            <SmartLink className="btn btn-white-pill" to={actionHref}>
              <span>{actionLabel}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </SmartLink>
          </MagneticWrap>
        )}
      </div>
    </section>
  );
}
