import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect } from 'react';
import studioLogo from '../../assets/rive-up-logo-crop.jpg';
import '../../styles/logo-animation.css';

export type LogoAnimationVariant = 'stage' | 'intro' | 'navbar';

export interface LogoAnimationProps {
  /** Display mode: large reveal stage, fullscreen intro overlay, or compact navbar hover lockup */
  variant?: LogoAnimationVariant;
  /** Square display size in pixels (ignored for navbar if overridden via CSS) */
  size?: number;
  /** Playback speed multiplier (e.g. 1 for normal, 0.5 for slow-motion review) */
  speed?: number;
  /** Increment to cleanly replay the choreography */
  replayKey?: number;
  /** Show subtle guide rectangles showing exact non-overlapping source masks */
  showGuides?: boolean;
  /** Called once the intro sequence finishes and begins exit */
  onComplete?: () => void;
  /** Controls visibility of the fullscreen intro overlay so exit animation plays cleanly */
  isOpen?: boolean;
  /** Optional click handler (used by navbar link variant) */
  href?: string;
  ariaLabel?: string;
}

/**
 * Exact non-overlapping percentage masks measured directly from the untouched
 * 980x980 official logo image (rive-up-logo-crop.jpg).
 * Every layer renders the EXACT original raster image without redrawing a single glyph.
 */
const MASKS = {
  leftBarClosed: 'inset(3% 82.25% 97% 3%)',
  leftBarOpen: 'inset(3% 82.25% 3% 3%)',

  bottomBarClosed: 'inset(82.04% 97% 3% 3%)',
  bottomBarOpen: 'inset(82.04% 60.5% 3% 3%)',

  topBarClosed: 'inset(3% 3% 82.04% 97%)',
  topBarOpen: 'inset(3% 3% 82.04% 39.3%)',

  rightBarClosed: 'inset(97% 3% 3% 82.04%)',
  rightBarOpen: 'inset(3% 3% 3% 82.04%)',

  theClosed: 'inset(17.96% 60.7% 82.04% 17.75%)',
  theOpen: 'inset(3% 60.7% 82.04% 17.75%)',

  riveClosed: 'inset(17.96% 82.25% 50% 17.75%)',
  riveOpen: 'inset(17.96% 17.96% 50% 17.75%)',

  upClosed: 'inset(50% 17.96% 17.96% 82.04%)',
  upOpen: 'inset(50% 17.96% 17.96% 17.75%)',

  studioClosed: 'inset(82.04% 17.96% 17.96% 39.5%)',
  studioOpen: 'inset(82.04% 17.96% 3% 39.5%)',
} as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export function LogoAnimation({
  variant = 'stage',
  size = 280,
  speed = 1,
  replayKey = 0,
  showGuides = false,
  onComplete,
  isOpen = true,
  href = '#top',
  ariaLabel = 'THE RIVE UP STUDIO — Home',
}: LogoAnimationProps) {
  const prefersReducedMotion = useReducedMotion();
  const s = (seconds: number) => seconds / Math.max(0.25, speed);

  // Auto-complete intro overlay once reveal holds
  useEffect(() => {
    if (variant !== 'intro' || !isOpen || !onComplete) return;
    const totalMs = prefersReducedMotion ? 120 : s(2.15) * 1000;
    const timer = window.setTimeout(onComplete, totalMs);
    return () => window.clearTimeout(timer);
  }, [variant, isOpen, onComplete, prefersReducedMotion, speed, replayKey]);

  /* ---------------- NAVBAR HOVER VARIANT ---------------- */
  if (variant === 'navbar') {
    return (
      <a
        href={href}
        className="logo-nav-btn"
        style={{ width: size, height: size }}
        aria-label={ariaLabel}
      >
        <span className="logo-nav-inner">
          <img src={studioLogo} alt="THE RIVE UP STUDIO" />
          <span className="logo-nav-sheen logo-nav-sheen--rive" aria-hidden="true" />
          <span className="logo-nav-sheen logo-nav-sheen--up" aria-hidden="true" />
        </span>
      </a>
    );
  }

  /* ---------------- CORE CHOREOGRAPHED MARK ---------------- */
  const mark = (
    <div
      key={replayKey}
      className="logo-anim-stage"
      style={{ width: `min(${size}px, 78vw)`, height: `min(${size}px, 78vw)` }}
      role="img"
      aria-label="THE RIVE UP STUDIO animated logo"
    >
      <motion.div
        className="logo-anim-plate"
        initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.965 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: prefersReducedMotion ? 0 : s(0.36), ease: EASE }}
      >
        {!prefersReducedMotion && (
          <>
            {/* 1. Bottom-left black bracket (vertical down -> horizontal right) */}
            <motion.div
              className="logo-anim-layer"
              initial={{ clipPath: MASKS.leftBarClosed }}
              animate={{ clipPath: MASKS.leftBarOpen }}
              transition={{ delay: s(0.18), duration: s(0.42), ease: EASE }}
            >
              <img src={studioLogo} alt="" aria-hidden="true" />
            </motion.div>

            <motion.div
              className="logo-anim-layer"
              initial={{ clipPath: MASKS.bottomBarClosed }}
              animate={{ clipPath: MASKS.bottomBarOpen }}
              transition={{ delay: s(0.42), duration: s(0.3), ease: EASE }}
            >
              <img src={studioLogo} alt="" aria-hidden="true" />
            </motion.div>

            {/* 2. Top-right black bracket (vertical up -> horizontal left) */}
            <motion.div
              className="logo-anim-layer"
              initial={{ clipPath: MASKS.rightBarClosed }}
              animate={{ clipPath: MASKS.rightBarOpen }}
              transition={{ delay: s(0.18), duration: s(0.42), ease: EASE }}
            >
              <img src={studioLogo} alt="" aria-hidden="true" />
            </motion.div>

            <motion.div
              className="logo-anim-layer"
              initial={{ clipPath: MASKS.topBarClosed }}
              animate={{ clipPath: MASKS.topBarOpen }}
              transition={{ delay: s(0.42), duration: s(0.32), ease: EASE }}
            >
              <img src={studioLogo} alt="" aria-hidden="true" />
            </motion.div>

            {/* 3. RIVE — sweeps left to right along its natural Blue→Cyan gradient */}
            <motion.div
              className="logo-anim-layer"
              initial={{ clipPath: MASKS.riveClosed, x: -8 }}
              animate={{ clipPath: MASKS.riveOpen, x: 0 }}
              transition={{ delay: s(0.58), duration: s(0.48), ease: EASE }}
            >
              <img src={studioLogo} alt="" aria-hidden="true" />
            </motion.div>

            {/* Subtle blue-to-cyan registration edge leading RIVE */}
            <motion.span
              className="logo-anim-sweep logo-anim-sweep--rive"
              aria-hidden="true"
              initial={{ left: '17.75%', opacity: 0 }}
              animate={{
                left: ['17.75%', '81.6%'],
                opacity: [0, 0.9, 0.9, 0],
              }}
              transition={{
                delay: s(0.58),
                duration: s(0.5),
                times: [0, 0.14, 0.82, 1],
                ease: EASE,
              }}
            />

            {/* 4. UP — sweeps right to left against RIVE along its Orange→Yellow band */}
            <motion.div
              className="logo-anim-layer"
              initial={{ clipPath: MASKS.upClosed, x: 8 }}
              animate={{ clipPath: MASKS.upOpen, x: 0 }}
              transition={{ delay: s(0.74), duration: s(0.48), ease: EASE }}
            >
              <img src={studioLogo} alt="" aria-hidden="true" />
            </motion.div>

            {/* Subtle orange-to-yellow registration edge leading UP */}
            <motion.span
              className="logo-anim-sweep logo-anim-sweep--up"
              aria-hidden="true"
              initial={{ right: '17.96%', opacity: 0 }}
              animate={{
                right: ['17.96%', '81.8%'],
                opacity: [0, 0.9, 0.9, 0],
              }}
              transition={{
                delay: s(0.74),
                duration: s(0.5),
                times: [0, 0.14, 0.82, 1],
                ease: EASE,
              }}
            />

            {/* 5. THE & STUDIO lock cleanly into top-left and bottom-right openings */}
            <motion.div
              className="logo-anim-layer"
              initial={{ clipPath: MASKS.theClosed, y: 6 }}
              animate={{ clipPath: MASKS.theOpen, y: 0 }}
              transition={{ delay: s(1.04), duration: s(0.32), ease: EASE }}
            >
              <img src={studioLogo} alt="" aria-hidden="true" />
            </motion.div>

            <motion.div
              className="logo-anim-layer"
              initial={{ clipPath: MASKS.studioClosed, y: -6 }}
              animate={{ clipPath: MASKS.studioOpen, y: 0 }}
              transition={{ delay: s(1.1), duration: s(0.34), ease: EASE }}
            >
              <img src={studioLogo} alt="" aria-hidden="true" />
            </motion.div>
          </>
        )}

        {/* 6. Master untouched single image crossfades cleanly on completion */}
        <motion.div
          className="logo-anim-master"
          initial={{ opacity: prefersReducedMotion ? 1 : 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: prefersReducedMotion ? 0 : s(1.42),
            duration: prefersReducedMotion ? 0 : s(0.26),
            ease: 'easeOut',
          }}
        >
          <img src={studioLogo} alt="THE RIVE UP STUDIO official logo" />
        </motion.div>

        {/* Optional slice inspector overlay */}
        {showGuides && (
          <div className="logo-anim-guides" aria-hidden="true">
            <span
              className="logo-guide-box logo-guide-box--dark"
              style={{ top: '3%', left: '3%', width: '14.75%', height: '94%' }}
            />
            <span
              className="logo-guide-box logo-guide-box--dark"
              style={{ top: '82.04%', left: '3%', width: '36.5%', height: '14.96%' }}
            />
            <span
              className="logo-guide-box logo-guide-box--dark"
              style={{ top: '3%', left: '39.3%', width: '57.7%', height: '14.96%' }}
            />
            <span
              className="logo-guide-box logo-guide-box--dark"
              style={{ top: '3%', left: '82.04%', width: '14.96%', height: '94%' }}
            />
            <span
              className="logo-guide-box"
              style={{ top: '17.96%', left: '17.75%', width: '64.29%', height: '32.04%' }}
            />
            <span
              className="logo-guide-box logo-guide-box--orange"
              style={{ top: '50%', left: '17.75%', width: '64.29%', height: '32.04%' }}
            />
            <span
              className="logo-guide-box logo-guide-box--dark"
              style={{ top: '3%', left: '17.75%', width: '21.55%', height: '14.96%' }}
            />
            <span
              className="logo-guide-box logo-guide-box--dark"
              style={{ top: '82.04%', left: '39.5%', width: '42.54%', height: '14.96%' }}
            />
          </div>
        )}
      </motion.div>
    </div>
  );

  /* ---------------- FULLSCREEN INTRO OVERLAY VARIANT ---------------- */
  if (variant === 'intro') {
    return (
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key={`intro-${replayKey}`}
            className="logo-intro-overlay"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {mark}
            <motion.span
              className="logo-intro-caption"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: s(1.15), duration: s(0.35) }}
            >
              Branding &amp; Graphic Design
            </motion.span>
            {onComplete && (
              <button
                type="button"
                className="logo-intro-skip"
                onClick={onComplete}
              >
                Skip
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  return mark;
}
