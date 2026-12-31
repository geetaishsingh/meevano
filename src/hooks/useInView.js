import { useEffect, useRef, useState } from "react";

/**
 * Observes when an element enters or approaches the viewport using IntersectionObserver.
 * Falls back to visible=true immediately if IntersectionObserver is unsupported.
 */
export function useInView({
  rootMargin = "240px 0px",
  threshold = 0.01,
  triggerOnce = true,
  initialInView = false,
} = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(
    () => initialInView || typeof IntersectionObserver === "undefined"
  );

  useEffect(() => {
    if (inView && triggerOnce) return undefined;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting || entry.intersectionRatio > 0) {
          setInView(true);
          if (triggerOnce) observer.disconnect();
        } else if (!triggerOnce) {
          setInView(false);
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [inView, rootMargin, threshold, triggerOnce]);

  return [ref, inView];
}
