import { useEffect, useMemo, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "../../utils/motionPreferences";
import { LenisContext } from "./lenisContext";

gsap.registerPlugin(ScrollTrigger);

/**
 * Provides Lenis smooth scrolling synchronized with GSAP ScrollTrigger.
 * Automatically disables smooth hijacking when `prefers-reduced-motion: reduce` is enabled.
 */
export default function SmoothScrollProvider({ children }) {
  const reducedMotion = usePrefersReducedMotion();
  const [lenisInstance, setLenisInstance] = useState(null);

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") {
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });

    const rafId = window.requestAnimationFrame(() => {
      setLenisInstance(lenis);
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.cancelAnimationFrame(rafId);
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenisInstance(null);
    };
  }, [reducedMotion]);

  const value = useMemo(
    () => (reducedMotion ? null : lenisInstance),
    [reducedMotion, lenisInstance]
  );

  return <LenisContext.Provider value={value}>{children}</LenisContext.Provider>;
}
