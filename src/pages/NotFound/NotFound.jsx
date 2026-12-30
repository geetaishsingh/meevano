import { ArrowLeft, Compass } from "lucide-react";
import { motion } from "motion/react";
import MagneticWrap from "../../components/motion/MagneticWrap";
import SmartLink from "../../components/ui/SmartLink/SmartLink";
import "./NotFound.scss";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <motion.div
        className="not-found-page__card"
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="not-found-page__icon"
          aria-hidden="true"
          animate={{ rotate: [0, 12, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Compass size={32} />
        </motion.div>
        <span>404</span>
        <h1>Page not found</h1>
        <p>
          The page you are looking for doesn&apos;t exist or may have been moved.
        </p>
        <MagneticWrap strength={0.18}>
          <SmartLink className="btn btn-primary" to="/">
            <ArrowLeft size={17} aria-hidden="true" />
            <span>Back to home</span>
          </SmartLink>
        </MagneticWrap>
      </motion.div>
    </main>
  );
}
