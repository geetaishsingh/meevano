import { ArrowRight } from "lucide-react";
import TiltCard from "../../motion/TiltCard";
import LazyImage from "../LazyImage/LazyImage";
import SmartLink from "../SmartLink/SmartLink";
import "./FeatureCard.scss";

/**
 * Reusable visual card for services, support options, legal policies, and trust pillars.
 * Enhanced with interactive 3D perspective tilt, specular glare, and scroll-triggered stagger.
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
          <LazyImage src={image} alt={title} />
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

  return (
    <TiltCard
      maxTilt={7}
      scaleOnHover={1.025}
      glareOpacity={0.18}
      data-stagger-item
      style={{ display: "flex", borderRadius: "18px" }}
    >
      {href ? (
        <SmartLink className={classes} to={href} style={{ width: "100%" }}>
          {content}
        </SmartLink>
      ) : (
        <article className={classes} style={{ width: "100%" }}>
          {content}
        </article>
      )}
    </TiltCard>
  );
}
