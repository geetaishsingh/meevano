import { useRef } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import MagneticWrap from "../../motion/MagneticWrap";
import SmartLink from "../SmartLink/SmartLink";
import { usePrefersReducedMotion } from "../../../utils/motionPreferences";
import "./PageHero.scss";

const defaultHighlights = [
  { label: "Managed Setup", value: "End-to-end", tone: "teal" },
  { label: "Reliability", value: "Monitored", tone: "indigo" },
  { label: "Support", value: "Dedicated", tone: "emerald" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

/**
 * Shared visual-first hero used across Services, Business, Information, Legal, and Trust pages.
 */
export default function PageHero({
  id,
  variant = "dark",
  eyebrowIcon: EyebrowIcon,
  eyebrow,
  title,
  description,
  actionLabel,
  actionHref,
  panelIcon: PanelIcon,
  statusIcon: StatusIcon = CheckCircle2,
  statusTitle,
  statusSubtitle,
  highlights = defaultHighlights,
  image = "/images/studio-site.jpg",
}) {
  const stageRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-9, 9]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [9, -9]), {
    stiffness: 220,
    damping: 22,
  });

  const handleStageMove = (e) => {
    if (reducedMotion || e.pointerType !== "mouse" || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleStageLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section className={`ui-page-hero is-${variant}`} id={id}>
      <div className="ui-page-hero__glow" aria-hidden="true" />
      <div className="ui-page-hero__inner">
        <motion.div
          className="ui-page-hero__content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="ui-page-hero__eyebrow" variants={itemVariants}>
            {EyebrowIcon && <EyebrowIcon size={14} aria-hidden="true" />}
            <span>{eyebrow}</span>
          </motion.div>
          <motion.h1 variants={itemVariants}>{title}</motion.h1>
          <motion.p variants={itemVariants}>{description}</motion.p>
          {actionLabel && actionHref && (
            <motion.div variants={itemVariants}>
              <MagneticWrap strength={0.18}>
                <SmartLink className="btn btn-primary ui-page-hero__action" to={actionHref}>
                  <span>{actionLabel}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </SmartLink>
              </MagneticWrap>
            </motion.div>
          )}
          <motion.ul
            className="ui-page-hero__checks"
            aria-label="Meevano benefits"
            variants={itemVariants}
          >
            <li><Zap size={15} aria-hidden="true" />Fully Managed</li>
            <li><ShieldCheck size={15} aria-hidden="true" />Secure &amp; Reliable</li>
            <li><TrendingUp size={15} aria-hidden="true" />Growth Focused</li>
          </motion.ul>
        </motion.div>

        <motion.div
          className="ui-page-hero__showcase"
          aria-hidden="true"
          initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          style={{ perspective: 1100 }}
        >
          <motion.div
            ref={stageRef}
            className="hero-photo-stage"
            onPointerMove={handleStageMove}
            onPointerLeave={handleStageLeave}
            style={reducedMotion ? undefined : { rotateX, rotateY }}
          >
            <img
              src={image}
              alt=""
              fetchPriority="high"
              className="hero-photo-stage__img"
            />
            <div className="hero-photo-stage__scrim" />

            <motion.div
              className="hero-photo-stage__badge"
              initial={reducedMotion ? false : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.32 }}
            >
              <Sparkles size={13} />
              <span>{eyebrow}</span>
            </motion.div>

            <motion.div
              className="hero-photo-stage__glass"
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hero-photo-stage__head">
                <div className="hero-photo-stage__emblem">
                  {PanelIcon ? <PanelIcon size={20} /> : <StatusIcon size={20} />}
                </div>
                <div>
                  <strong>{statusTitle || eyebrow}</strong>
                  <span>{statusSubtitle || "Complete Digital Management"}</span>
                </div>
              </div>

              <div className="hero-photo-stage__tiles">
                {highlights.map((item) => (
                  <div className={`stage-tile tone-${item.tone}`} key={item.label}>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
