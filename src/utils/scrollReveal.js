import { useEffect } from "react";

/**
 * Progressive-enhancement fallback for CSS scroll-driven view-timeline reveals.
 * Only activates when the browser lacks native `(animation-timeline: view()) and (animation-range: entry)`
 * support and the user has not requested reduced motion.
 */
export function useScrollRevealFallback(selector = "[data-reveal]") {
  useEffect(() => {
    const supportsScrollTimeline =
      typeof CSS !== "undefined" &&
      CSS.supports("(animation-timeline: view()) and (animation-range: entry)");
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const elements = Array.from(document.querySelectorAll(selector));
    if (elements.length === 0) return undefined;

    if (supportsScrollTimeline || prefersReducedMotion) {
      elements.forEach((el) => el.setAttribute("data-revealed", "true"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "true");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [selector]);
}
