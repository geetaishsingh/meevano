import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Bidirectional GSAP + ScrollTrigger choreography hook for pages.
 * Every animated section and grid animates in when entering the viewport (scrolling down or up)
 * and smoothly reverses when leaving the viewport—never staying permanently static.
 */
export function usePageScrollAnimations(containerRef, deps = []) {
  useEffect(() => {
    const root = containerRef?.current;
    if (!root || typeof window === "undefined") return undefined;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // 1. Staggered 3D perspective card / item grids (bidirectional)
        gsap.utils.toArray("[data-stagger-grid]", root).forEach((grid) => {
          const items = grid.querySelectorAll("[data-stagger-item]");
          if (!items.length) return;

          gsap.fromTo(
            items,
            {
              y: 48,
              opacity: 0,
              scale: 0.91,
              rotateX: 12,
              transformPerspective: 950,
              transformOrigin: "50% 80%",
            },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              rotateX: 0,
              duration: 0.72,
              stagger: { amount: 0.34, from: "start" },
              ease: "power3.out",
              scrollTrigger: {
                trigger: grid,
                start: "top 90%",
                end: "bottom 8%",
                toggleActions: "play reverse play reverse",
                invalidateOnRefresh: true,
              },
            }
          );
        });

        // 2. Individual scroll reveal elements (bidirectional)
        gsap.utils.toArray("[data-reveal-up]", root).forEach((el) => {
          gsap.fromTo(
            el,
            {
              y: 40,
              opacity: 0,
              scale: 0.95,
            },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.75,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                end: "bottom 8%",
                toggleActions: "play reverse play reverse",
                invalidateOnRefresh: true,
              },
            }
          );
        });

        // 3. Cinematic clip-path curtain reveals for showcase media (bidirectional)
        gsap.utils.toArray("[data-clip-reveal]", root).forEach((el) => {
          gsap.fromTo(
            el,
            {
              clipPath: "inset(14% 4% 14% 4% round 22px)",
              scale: 1.07,
              opacity: 0.35,
            },
            {
              clipPath: "inset(0% 0% 0% 0% round 22px)",
              scale: 1,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                end: "bottom 8%",
                toggleActions: "play reverse play reverse",
                invalidateOnRefresh: true,
              },
            }
          );
        });

        // 4. Scrubbed 3D depth scale for banners (naturally bidirectional with scroll)
        gsap.utils.toArray("[data-scrub-scale]", root).forEach((el) => {
          gsap.fromTo(
            el,
            { scale: 0.93, y: 26 },
            {
              scale: 1,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 96%",
                end: "top 38%",
                scrub: 0.75,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        // 5. Scrubbed parallax for images & media layers (naturally bidirectional with scroll)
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
                invalidateOnRefresh: true,
              },
            }
          );
        });

        // 6. Animated numeric counters (re-triggers on scroll down & up)
        gsap.utils.toArray("[data-count-to]", root).forEach((el) => {
          const target = Number(el.getAttribute("data-count-to"));
          const suffix = el.getAttribute("data-count-suffix") || "";
          const prefix = el.getAttribute("data-count-prefix") || "";
          if (Number.isNaN(target)) return;

          const state = { value: 0 };
          gsap.to(state, {
            value: target,
            duration: 1.25,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              end: "bottom 8%",
              toggleActions: "restart reset restart reset",
            },
            onUpdate: () => {
              el.textContent = `${prefix}${Math.round(state.value)}${suffix}`;
            },
          });
        });
      }, root);

      return () => ctx.revert();
    });

    // Refresh ScrollTrigger after route transition (420ms) and lazy image layout settle
    const t1 = window.setTimeout(() => ScrollTrigger.refresh(), 220);
    const t2 = window.setTimeout(() => ScrollTrigger.refresh(), 550);
    const t3 = window.setTimeout(() => ScrollTrigger.refresh(), 1100);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      mm.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef, ...deps]);
}
