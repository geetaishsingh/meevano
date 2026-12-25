import "./MeevanoLogo.scss";

/**
 * Meevano brand logo using the official logo image.
 */
export default function MeevanoLogo({ variant = "dark", size = "md" }) {
  return (
    <span className={`meevano-logo is-${variant} is-${size}`}>
      <img
        className="meevano-logo__img"
        src="/meevano-logo.png"
        alt="Meevano"
        decoding="async"
      />
    </span>
  );
}
