import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { MotionConfig, motion } from "motion/react";
import Header from "../components/layout/Header/Header";
import Footer from "../components/layout/Footer/Footer";
import PageSkeleton from "../components/ui/PageSkeleton/PageSkeleton";
import SmoothScrollProvider from "../components/motion/SmoothScrollProvider";
import { useLenis } from "../components/motion/lenisContext";
import ScrollProgressBar from "../components/motion/ScrollProgressBar";
import CursorSpotlight from "../components/motion/CursorSpotlight";
import Preloader from "../components/motion/Preloader";
import { usePrefersReducedMotion } from "../utils/motionPreferences";

function LayoutShell() {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        if (lenis) {
          lenis.scrollTo(target, { offset: -84, duration: 1.05 });
        } else {
          target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
        }
        return;
      }
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, lenis, reducedMotion]);

  return (
    <>
      <Preloader />
      <ScrollProgressBar />
      <CursorSpotlight />
      <Header />
      <motion.div
        key={pathname}
        className="page-transition"
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      >
        <Suspense fallback={<PageSkeleton />}>
          <Outlet />
        </Suspense>
      </motion.div>
      <Footer />
    </>
  );
}

export default function MainLayout() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <LayoutShell />
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
