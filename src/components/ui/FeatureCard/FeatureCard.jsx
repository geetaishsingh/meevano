import { ArrowRight } from "lucide-react";
import SmartLink from "../SmartLink/SmartLink";
import "./FeatureCard.scss";

/**
 * Reusable visual card for services, support options, legal policies, and trust pillars.
 * Supports an optional `image` header and tone-matched ambient gradient styling.
 */
export default function FeatureCard({
  icon: Icon,
  title,
  description,
  href,
  image,
  tone = "teal",
  layout = "row",
  showArrow = Boolean(href),
}) {
  const content = (
    <>
      {image && (
        <div className="ui-feature-card__media">
          <img src={image} alt={title} loading="lazy" />
          <div className="ui-feature-card__media-scrim" aria-hidden="true" />
          {Icon && (
            <div className={`ui-feature-card__icon is-floating tone-${tone}`} aria-hidden="true">
              <Icon size={20} />
            </div>
          )}
        </div>
      )}

      <div className="ui-feature-card__inner">
        {!image && Icon && (
          <div className={`ui-feature-card__icon tone-${tone}`} aria-hidden="true">
            <Icon size={22} />
          </div>
        )}
        <div className="ui-feature-card__body">
          <h3>{title}</h3>
          {description && <p>{description}</p>}
        </div>
        {showArrow && (
          <ArrowRight className="ui-feature-card__arrow" size={18} aria-hidden="true" />
        )}
      </div>
    </>
  );

  const classes = `ui-feature-card is-${layout} tone-accent-${tone}${image ? " has-media" : ""}`;

  if (href) {
    return (
      <SmartLink className={classes} to={href}>
        {content}
      </SmartLink>
    );
  }

  return <article className={classes}>{content}</article>;
}
