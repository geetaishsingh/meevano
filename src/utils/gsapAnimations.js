import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * High-impact GSAP + ScrollTrigger choreography hook for pages.
 * Automatically scopes all animations via `gsap.context()` and respects
 * `(prefers-reduced-motion: no-preference)`.
 */
export function usePageScrollAnimations(containerRef, deps = []) {
  useEffect(() => {
    const root = containerRef?.current;
    if (!root || typeof window === "undefined") return undefined;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // 1. Staggered 3D perspective card / item grids
        gsap.utils.toArray("[data-stagger-grid]", root).forEach((grid) => {
          const items = grid.querySelectorAll("[data-stagger-item]");
          if (!items.length) return;

          gsap.from(items, {
            y: 50,
            opacity: 0,
            scale: 0.9,
            rotateX: 14,
            transformPerspective: 950,
            transformOrigin: "50% 80%",
            duration: 0.85,
            stagger: { amount: 0.45, from: "start" },
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: grid,
              start: "top 85%",
              once: true,
            },
          });
        });

        // 2. Individual scroll reveal elements
        gsap.utils.toArray("[data-reveal-up]", root).forEach((el) => {
          gsap.from(el, {
            y: 44,
            opacity: 0,
            scale: 0.95,
            duration: 0.88,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 87%",
              once: true,
            },
          });
        });

        // 3. Cinematic clip-path curtain reveals for showcase media
        gsap.utils.toArray("[data-clip-reveal]", root).forEach((el) => {
          gsap.fromTo(
            el,
            {
              clipPath: "inset(14% 4% 14% 4% round 22px)",
              scale: 1.08,
              opacity: 0.35,
            },
            {
              clipPath: "inset(0% 0% 0% 0% round 22px)",
              scale: 1,
              opacity: 1,
              duration: 1.05,
              ease: "power3.out",
              clearProps: "transform,clipPath",
              scrollTrigger: {
                trigger: el,
                start: "top 84%",
                once: true,
              },
            }
          );
        });

        // 4. Scrubbed 3D depth scale for banners
        gsap.utils.toArray("[data-scrub-scale]", root).forEach((el) => {
          gsap.fromTo(
            el,
            { scale: 0.94, y: 24 },
            {
              scale: 1,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 95%",
                end: "top 40%",
                scrub: 0.75,
              },
            }
          );
        });

        // 5. Scrubbed parallax for images & media layers
        gsap.utils.toArray("[data-parallax]", root).forEach((el) => {
          const speed = (Number(el.getAttribute("data-parallax")) || -32) * 1.35;
          gsap.fromTo(
            el,
            { y: -speed * 0.55, scale: 1.08 },
            {
              y: speed * 0.55,
              scale: 1.08,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.65,
              },
            }
          );
        });

        // 6. Animated numeric counters
        gsap.utils.toArray("[data-count-to]", root).forEach((el) => {
          const target = Number(el.getAttribute("data-count-to"));
          const suffix = el.getAttribute("data-count-suffix") || "";
          const prefix = el.getAttribute("data-count-prefix") || "";
          if (Number.isNaN(target)) return;

          const state = { value: 0 };
          gsap.to(state, {
            value: target,
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${prefix}${Math.round(state.value)}${suffix}`;
            },
          });
        });
      }, root);

      return () => ctx.revert();
    });

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 280);

    return () => {
      window.clearTimeout(refreshTimer);
      mm.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef, ...deps]);
}
