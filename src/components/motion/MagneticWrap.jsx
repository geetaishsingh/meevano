import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { usePrefersReducedMotion } from "../../utils/motionPreferences";

/**
 * Subtle magnetic attraction wrapper for primary CTAs and interactive pills.
 * Gracefully degrades to a static wrapper on touch devices or reduced motion.
 */
export default function MagneticWrap({
  children,
  strength = 0.24,
  className = "",
  style,
}) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 320, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 320, damping: 22, mass: 0.4 });

  const handlePointerMove = (e) => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      ref={ref}
      className={`mv-magnetic ${className}`.trim()}
      style={{
        display: "inline-flex",
        x: reducedMotion ? 0 : springX,
        y: reducedMotion ? 0 : springY,
        ...style,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}
    </motion.span>
  );
}
