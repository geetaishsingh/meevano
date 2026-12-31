import { Suspense, useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useInView } from "../../../hooks/useInView";
import "./ViewportSection.scss";

function DefaultSectionSkeleton({ minHeight }) {
  return (
    <div
      className="ui-viewport-skeleton"
      style={{ minHeight }}
      aria-busy="true"
      aria-label="Loading section"
    >
      <div className="ui-viewport-skeleton__bar" />
      <div className="ui-viewport-skeleton__grid">
        <div className="ui-viewport-skeleton__card" />
        <div className="ui-viewport-skeleton__card" />
        <div className="ui-viewport-skeleton__card" />
      </div>
    </div>
  );
}

/**
 * Defers mounting heavy below-the-fold sections and lazy-loaded components
 * until they approach the viewport, displaying a lightweight skeleton until ready.
 */
export default function ViewportSection({
  children,
  fallback,
  minHeight = 320,
  rootMargin = "320px 0px",
  className = "",
}) {
  const [ref, inView] = useInView({ rootMargin });

  useEffect(() => {
    if (!inView) return undefined;
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(id);
  }, [inView]);

  const skeleton = fallback ?? <DefaultSectionSkeleton minHeight={minHeight} />;

  return (
    <div ref={ref} className={className || undefined}>
      {inView ? (
        <Suspense fallback={skeleton}>{children}</Suspense>
      ) : (
        skeleton
      )}
    </div>
  );
}
