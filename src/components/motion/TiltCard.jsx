import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { usePrefersReducedMotion } from "../../utils/motionPreferences";

/**
 * Interactive 3D perspective tilt wrapper with dynamic pointer-tracking glare.
 * Automatically falls back to a flat wrapper on touch devices or reduced motion.
 */
export default function TiltCard({
  children,
  className = "",
  maxTilt = 8,
  scaleOnHover = 1.025,
  glareOpacity = 0.16,
  style,
  ...rest
}) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const hoverState = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 24, mass: 0.5 });
  const smoothHover = useSpring(hoverState, { stiffness: 260, damping: 26 });

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const glareX = useTransform(smoothX, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(smoothY, [0, 1], ["0%", "100%"]);
  const glareAlpha = useTransform(smoothHover, [0, 1], [0, glareOpacity]);

  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255, 255, 255, ${glareAlpha}), transparent 62%)`;

  const handlePointerMove = (e) => {
    if (reducedMotion || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set(Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)));
    mouseY.set(Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)));
    hoverState.set(1);
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    hoverState.set(0);
  };

  if (reducedMotion) {
    return (
      <div className={className} style={style} {...rest}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={`mv-tilt-card ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileHover={{ scale: scaleOnHover }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      style={{
        position: "relative",
        transformStyle: "preserve-3d",
        transformPerspective: 950,
        rotateX,
        rotateY,
        ...style,
      }}
      {...rest}
    >
      {children}
      <motion.div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          pointerEvents: "none",
          zIndex: 5,
          background: glareBg,
        }}
      />
    </motion.div>
  );
}
