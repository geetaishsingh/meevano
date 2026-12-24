import { ArrowRight } from "lucide-react";
import SmartLink from "../SmartLink/SmartLink";
import "./FeatureCard.scss";

/**
 * Reusable card for support options, legal policies, trust pillars, and services.
 * Renders as a link when `href` is provided, otherwise as a static article.
 */
export default function FeatureCard({
  icon: Icon,
  title,
  description,
  href,
  tone = "teal",
  layout = "row",
  showArrow = Boolean(href),
}) {
  const content = (
    <>
      {Icon && (
        <div className={`ui-feature-card__icon tone-${tone}`} aria-hidden="true">
          <Icon size={24} />
        </div>
      )}
      <div className="ui-feature-card__body">
        <h3>{title}</h3>
        {description && <p>{description}</p>}
      </div>
      {showArrow && (
        <ArrowRight className="ui-feature-card__arrow" size={18} aria-hidden="true" />
      )}
    </>
  );

  const classes = `ui-feature-card is-${layout}`;

  if (href) {
    return (
      <SmartLink className={classes} to={href}>
        {content}
      </SmartLink>
    );
  }

  return <article className={classes}>{content}</article>;
}
