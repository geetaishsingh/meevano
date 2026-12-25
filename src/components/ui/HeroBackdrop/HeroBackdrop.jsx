import { useId } from "react";

/**
 * Giant folded teal "M" geometric backdrop behind hero cards.
 */
export default function HeroBackdrop({ className = "hero-m-backdrop" }) {
  const gradLeft = useId();
  const gradMid = useId();
  const gradRight = useId();

  return (
    <svg
      className={className}
      viewBox="0 0 460 420"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradLeft} x1="40" y1="20" x2="140" y2="390" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5cc5c1" />
          <stop offset="100%" stopColor="#2b9b99" />
        </linearGradient>
        <linearGradient id={gradMid} x1="140" y1="20" x2="290" y2="310" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#146367" />
          <stop offset="100%" stopColor="#0e4b4f" />
        </linearGradient>
        <linearGradient id={gradRight} x1="250" y1="20" x2="430" y2="380" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6cd0cb" />
          <stop offset="100%" stopColor="#35a6a3" />
        </linearGradient>
      </defs>
      {/* Left pillar */}
      <polygon points="75,28 168,28 118,395 24,395" fill={`url(#${gradLeft})`} />
      {/* Center folded V */}
      <polygon points="168,28 242,188 218,300 132,145" fill={`url(#${gradMid})`} />
      {/* Right diagonal + pillar */}
      <polygon points="325,28 426,28 378,395 218,300 242,188" fill={`url(#${gradRight})`} />
    </svg>
  );
}
