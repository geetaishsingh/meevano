import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import MeevanoLogo from "../ui/MeevanoLogo/MeevanoLogo";
import { usePrefersReducedMotion } from "../../utils/motionPreferences";
import "./Preloader.scss";

const SESSION_KEY = "meevano_intro_seen";

/**
 * Elegant initial brand curtain shown once per browser session.
 * Skipped automatically when `prefers-reduced-motion: reduce` is enabled.
 */
export default function Preloader() {
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });

  const shouldShow = visible && !reducedMotion;

  useEffect(() => {
    if (!shouldShow) return undefined;

    const timer = window.setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore storage restrictions
      }
    }, 820);

    return () => window.clearTimeout(timer);
  }, [shouldShow]);

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          className="mv-preloader"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: "-4%",
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
        >
          <motion.div
            className="mv-preloader__inner"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
            }}
          >
            <MeevanoLogo variant="light" size="lg" />
            <div className="mv-preloader__bar">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <p>Complete Digital Management</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
