import { useId } from "react";
import "./MeevanoLogo.scss";

/**
 * Redesigned Meevano brand mark + wordmark in crisp inline SVG.
 */
export default function MeevanoLogo({ variant = "dark", size = "md" }) {
  const gradId = useId();

  return (
    <span className={`meevano-logo is-${variant} is-${size}`}>
      <svg
        className="meevano-logo__mark"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="52%" stopColor="#0d9488" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>
        <rect width="36" height="36" rx="10" fill={`url(#${gradId})`} />
        <path
          d="M9 25V11h3.6l5.4 7.8 5.4-7.8H27v14h-3.2v-8.3l-4.5 6.4h-2.6l-4.5-6.4V25H9z"
          fill="#ffffff"
        />
      </svg>
      <span className="meevano-logo__wordmark">Meevano</span>
    </span>
  );
}
