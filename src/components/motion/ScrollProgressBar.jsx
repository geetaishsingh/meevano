import { useEffect, useRef } from "react";
import "./ScrollProgressBar.scss";

/**
 * Top-of-viewport scroll progress indicator.
 * Uses native CSS `animation-timeline: scroll()` where supported,
 * with a lightweight rAF-throttled fallback for older browsers.
 */
export default function ScrollProgressBar() {
  const barRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const supportsNative =
      typeof CSS !== "undefined" && CSS.supports("animation-timeline", "scroll()");

    if (reduced || supportsNative) return undefined;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = barRef.current;
      if (!el) return;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      el.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return <div ref={barRef} className="mv-scroll-progress" aria-hidden="true" />;
}
