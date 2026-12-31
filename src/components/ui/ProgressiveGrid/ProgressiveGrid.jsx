import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useInView } from "../../../hooks/useInView";
import "../ViewportSection/ViewportSection.scss";

/**
 * Renders an initial batch of items and progressively appends more batches
 * as the sentinel enters the viewport (infinite scroll / viewport pagination).
 */
export default function ProgressiveGrid({
  items,
  initialCount = 6,
  batchSize = 6,
  className = "",
  renderItem,
  ...rest
}) {
  const [visibleCount, setVisibleCount] = useState(() =>
    Math.min(initialCount, items.length)
  );
  const [sentinelRef, sentinelInView] = useInView({
    rootMargin: "220px 0px",
    triggerOnce: false,
  });

  useEffect(() => {
    setVisibleCount(Math.min(initialCount, items.length));
  }, [items, initialCount]);

  useEffect(() => {
    if (!sentinelInView || visibleCount >= items.length) return undefined;
    const timer = window.setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + batchSize, items.length));
      window.requestAnimationFrame(() => ScrollTrigger.refresh());
    }, 90);
    return () => window.clearTimeout(timer);
  }, [sentinelInView, visibleCount, items.length, batchSize]);

  const visibleItems = items.slice(0, visibleCount);
  const hasMore = visibleCount < items.length;

  return (
    <>
      <div className={className} {...rest}>
        {visibleItems.map((item, index) => renderItem(item, index))}
      </div>

      {hasMore && (
        <div
          ref={sentinelRef}
          className="ui-progressive-sentinel"
          aria-busy="true"
          aria-label="Loading more items"
        >
          <div className="ui-progressive-sentinel__skeletons">
            <div className="ui-progressive-sentinel__card" />
            <div className="ui-progressive-sentinel__card" />
            <div className="ui-progressive-sentinel__card" />
          </div>
        </div>
      )}
    </>
  );
}
