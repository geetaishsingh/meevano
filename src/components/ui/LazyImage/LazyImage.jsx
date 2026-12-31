import { useState } from "react";
import { useInView } from "../../../hooks/useInView";
import "./LazyImage.scss";

/**
 * Viewport-aware image loader.
 * Defers setting `src` until the image approaches the viewport, showing a lightweight
 * shimmer skeleton until loaded. Pass `priority` for above-the-fold hero images.
 */
export default function LazyImage({
  src,
  alt = "",
  className = "",
  wrapperClassName = "",
  priority = false,
  rootMargin = "260px 0px",
  ...imgProps
}) {
  const [ref, inView] = useInView({
    rootMargin,
    initialInView: priority,
  });
  const [loaded, setLoaded] = useState(false);

  const shouldLoad = priority || inView;

  return (
    <span ref={ref} className={`ui-lazy-image ${wrapperClassName}`.trim()}>
      {!loaded && <span className="ui-lazy-image__skeleton" aria-hidden="true" />}
      {shouldLoad && (
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : undefined}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          className={`ui-lazy-image__img${loaded ? " is-loaded" : ""} ${className}`.trim()}
          {...imgProps}
        />
      )}
    </span>
  );
}
