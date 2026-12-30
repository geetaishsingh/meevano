import "./SectionHeading.scss";


export default function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  align = "left",
  className = "",
}) {
  return (
    <div className={`ui-section-heading is-${align} ${className}`.trim()} data-reveal-up>
      {eyebrow && <span className="ui-section-heading__eyebrow">{eyebrow}</span>}
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
