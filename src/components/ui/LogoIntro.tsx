import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import studioLogo from '../../assets/rive-up-logo-crop.jpg';
import '../../styles/logo-intro.css';

export interface LogoIntroProps {
  /** Called once the full intro and transition into the homepage complete */
  onComplete?: () => void;
  /** Optional override to force replay (e.g., during development preview) */
  forcePlay?: boolean;
}

/**
 * Module-scoped flag:
 * - Resets automatically on every fresh visit or browser refresh (F5 / Ctrl+R).
 * - Stays `true` during same-session SPA navigation so the intro does not replay.
 */
let hasCompletedIntroThisLoad = false;

/**
 * Exact non-overlapping percentage masks measured directly from the untouched
 * 980x980 official THE RIVE UP STUDIO logo file (rive-up-logo-crop.jpg).
 * Zero pixels are redrawn, recolored, distorted, or replaced.
 */
const MASKS = {
  leftBarClosed: 'inset(3% 82.25% 97% 3%)',
  leftBarOpen: 'inset(3% 82.25% 3% 3%)',

  bottomBarClosed: 'inset(82.04% 97% 3% 3%)',
  bottomBarOpen: 'inset(82.04% 60.5% 3% 3%)',

  rightBarClosed: 'inset(97% 3% 3% 82.04%)',
  rightBarOpen: 'inset(3% 3% 3% 82.04%)',

  topBarClosed: 'inset(3% 3% 82.04% 97%)',
  topBarOpen: 'inset(3% 3% 82.04% 39.3%)',

  riveClosed: 'inset(17.96% 82.25% 50% 17.75%)',
  riveOpen: 'inset(17.96% 17.96% 50% 17.75%)',

  upClosed: 'inset(50% 17.96% 17.96% 82.04%)',
  upOpen: 'inset(50% 17.96% 17.96% 17.75%)',

  theClosed: 'inset(17.96% 60.7% 82.04% 17.75%)',
  theOpen: 'inset(3% 60.7% 82.04% 17.75%)',

  studioClosed: 'inset(82.04% 17.96% 17.96% 39.5%)',
  studioOpen: 'inset(82.04% 17.96% 3% 39.5%)',
} as const;

const EASE_FLOW = [0.22, 1, 0.36, 1] as const;
const EASE_LOCKUP = [0.72, 0, 0.2, 1] as const;
const EASE_WIPE = [0.76, 0, 0.24, 1] as const;

type IntroPhase = 'logo' | 'lockup' | 'wipeIn' | 'wipeOut' | 'done';

function useResponsiveSizes() {
  const getSizes = () => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 1440;
    if (w < 480) {
      return { startSize: 152, endSize: 42, gap: 12 };
    }
    if (w < 768) {
      return { startSize: 186, endSize: 58, gap: 16 };
    }
    if (w < 1120) {
      return { startSize: 214, endSize: 72, gap: 22 };
    }
    return { startSize: 232, endSize: 84, gap: 26 };
  };

  const [sizes, setSizes] = useState(getSizes);

  useLayoutEffect(() => {
    const onResize = () => setSizes(getSizes());
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return sizes;
}

export function LogoIntro({ onComplete, forcePlay = false }: LogoIntroProps) {
  const prefersReducedMotion = useReducedMotion();
  const { startSize, endSize, gap } = useResponsiveSizes();

  const [phase, setPhase] = useState<IntroPhase>(() =>
    forcePlay || !hasCompletedIntroThisLoad ? 'logo' : 'done'
  );

  const isOverlayOpen = phase === 'logo' || phase === 'lockup' || phase === 'wipeIn';
  const showCurtain = phase === 'wipeIn' || phase === 'wipeOut';
  const isLockupActive = phase === 'lockup' || phase === 'wipeIn' || prefersReducedMotion;

  const dismissNow = useCallback(() => {
    hasCompletedIntroThisLoad = true;
    setPhase('done');
    onComplete?.();
  }, [onComplete]);

  // Lock background scroll while intro is active
  useEffect(() => {
    if (phase === 'done') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [phase]);

  // Choreographed timeline (~3.75s total, matching reference video pacing)
  useEffect(() => {
    if (phase === 'done') return;

    if (prefersReducedMotion) {
      const reducedTimer = window.setTimeout(dismissNow, 650);
      return () => window.clearTimeout(reducedTimer);
    }

    const tLockup = window.setTimeout(() => setPhase('lockup'), 1020);
    const tWipeIn = window.setTimeout(() => setPhase('wipeIn'), 2180);
    const tWipeOut = window.setTimeout(() => setPhase('wipeOut'), 2560);
    const tDone = window.setTimeout(() => {
      hasCompletedIntroThisLoad = true;
      setPhase('done');
      onComplete?.();
    }, 2960);

    return () => {
      window.clearTimeout(tLockup);
      window.clearTimeout(tWipeIn);
      window.clearTimeout(tWipeOut);
      window.clearTimeout(tDone);
    };
  }, [prefersReducedMotion, dismissNow, onComplete]);

  if (phase === 'done') return null;

  return (
    <>
      <AnimatePresence>
        {isOverlayOpen && (
          <motion.div
            key="rive-up-intro-stage"
            className="logo-intro-root"
            role="dialog"
            aria-modal="true"
            aria-label="THE RIVE UP STUDIO CREATIVE MINDS intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.04, ease: 'linear' }}
          >
            {/* Subtle architectural guide rings & center axis inspired by reference video */}
            <div className="logo-intro-guides" aria-hidden="true">
              <span className="logo-intro-axis-x" />
              <span className="logo-intro-ring logo-intro-ring--1" />
              <span className="logo-intro-ring logo-intro-ring--2" />
              <span className="logo-intro-ring logo-intro-ring--3" />
            </div>

            {/* Horizontally centered coordinated lockup */}
            <div className="logo-intro-lockup">
              {/* EXACT ORIGINAL LOGO — starts large & centered, then scales down & shifts left */}
              <motion.div
                className="logo-intro-frame"
                initial={
                  prefersReducedMotion
                    ? { width: endSize, height: endSize, opacity: 1 }
                    : { width: startSize, height: startSize, opacity: 0, scale: 0.94 }
                }
                animate={{
                  width: isLockupActive ? endSize : startSize,
                  height: isLockupActive ? endSize : startSize,
                  opacity: 1,
                  scale: 1,
                }}
                transition={
                  isLockupActive && !prefersReducedMotion
                    ? { duration: 0.56, ease: EASE_LOCKUP }
                    : { duration: prefersReducedMotion ? 0 : 0.3, ease: EASE_FLOW }
                }
              >
                {!prefersReducedMotion && (
                  <>
                    {/* 1. Opposing black L-brackets draw continuously */}
                    <motion.div
                      className="logo-intro-slice"
                      initial={{ clipPath: MASKS.leftBarClosed }}
                      animate={{ clipPath: MASKS.leftBarOpen }}
                      transition={{ delay: 0.06, duration: 0.3, ease: EASE_FLOW }}
                    >
                      <img src={studioLogo} alt="" aria-hidden="true" />
                    </motion.div>

                    <motion.div
                      className="logo-intro-slice"
                      initial={{ clipPath: MASKS.bottomBarClosed }}
                      animate={{ clipPath: MASKS.bottomBarOpen }}
                      transition={{ delay: 0.24, duration: 0.22, ease: EASE_FLOW }}
                    >
                      <img src={studioLogo} alt="" aria-hidden="true" />
                    </motion.div>

                    <motion.div
                      className="logo-intro-slice"
                      initial={{ clipPath: MASKS.rightBarClosed }}
                      animate={{ clipPath: MASKS.rightBarOpen }}
                      transition={{ delay: 0.06, duration: 0.3, ease: EASE_FLOW }}
                    >
                      <img src={studioLogo} alt="" aria-hidden="true" />
                    </motion.div>

                    <motion.div
                      className="logo-intro-slice"
                      initial={{ clipPath: MASKS.topBarClosed }}
                      animate={{ clipPath: MASKS.topBarOpen }}
                      transition={{ delay: 0.24, duration: 0.22, ease: EASE_FLOW }}
                    >
                      <img src={studioLogo} alt="" aria-hidden="true" />
                    </motion.div>

                    {/* 2. RIVE (Blue→Cyan) & UP (Orange→Yellow) sweep in counter-motion */}
                    <motion.div
                      className="logo-intro-slice"
                      initial={{ clipPath: MASKS.riveClosed, x: -6 }}
                      animate={{ clipPath: MASKS.riveOpen, x: 0 }}
                      transition={{ delay: 0.34, duration: 0.34, ease: EASE_FLOW }}
                    >
                      <img src={studioLogo} alt="" aria-hidden="true" />
                    </motion.div>

                    <motion.span
                      className="logo-intro-rule logo-intro-rule--rive"
                      aria-hidden="true"
                      initial={{ left: '17.75%', opacity: 0 }}
                      animate={{
                        left: ['17.75%', '81.6%'],
                        opacity: [0, 0.9, 0.8, 0],
                      }}
                      transition={{
                        delay: 0.34,
                        duration: 0.36,
                        times: [0, 0.16, 0.82, 1],
                        ease: EASE_FLOW,
                      }}
                    />

                    <motion.div
                      className="logo-intro-slice"
                      initial={{ clipPath: MASKS.upClosed, x: 6 }}
                      animate={{ clipPath: MASKS.upOpen, x: 0 }}
                      transition={{ delay: 0.44, duration: 0.34, ease: EASE_FLOW }}
                    >
                      <img src={studioLogo} alt="" aria-hidden="true" />
                    </motion.div>

                    <motion.span
                      className="logo-intro-rule logo-intro-rule--up"
                      aria-hidden="true"
                      initial={{ right: '17.96%', opacity: 0 }}
                      animate={{
                        right: ['17.96%', '81.8%'],
                        opacity: [0, 0.9, 0.8, 0],
                      }}
                      transition={{
                        delay: 0.44,
                        duration: 0.36,
                        times: [0, 0.16, 0.82, 1],
                        ease: EASE_FLOW,
                      }}
                    />

                    {/* 3. THE & STUDIO settle cleanly after graphic assembly */}
                    <motion.div
                      className="logo-intro-slice"
                      initial={{ clipPath: MASKS.theClosed, y: 5 }}
                      animate={{ clipPath: MASKS.theOpen, y: 0 }}
                      transition={{ delay: 0.68, duration: 0.24, ease: EASE_FLOW }}
                    >
                      <img src={studioLogo} alt="" aria-hidden="true" />
                    </motion.div>

                    <motion.div
                      className="logo-intro-slice"
                      initial={{ clipPath: MASKS.studioClosed, y: -5 }}
                      animate={{ clipPath: MASKS.studioOpen, y: 0 }}
                      transition={{ delay: 0.72, duration: 0.24, ease: EASE_FLOW }}
                    >
                      <img src={studioLogo} alt="" aria-hidden="true" />
                    </motion.div>
                  </>
                )}

                {/* 4. Master untouched single logo locks cleanly (zero seams) */}
                <motion.div
                  className="logo-intro-master"
                  initial={{ opacity: prefersReducedMotion ? 1 : 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    delay: prefersReducedMotion ? 0 : 0.88,
                    duration: prefersReducedMotion ? 0 : 0.16,
                    ease: 'easeOut',
                  }}
                >
                  <img src={studioLogo} alt="THE RIVE UP STUDIO" />
                </motion.div>
              </motion.div>

              {/* Coordinated CREATIVE MINDS reveal directly out from the logo's right edge */}
              <motion.div
                className="logo-intro-wordmark-slot"
                initial={
                  prefersReducedMotion
                    ? { width: 'auto', marginLeft: gap }
                    : { width: 0, marginLeft: 0 }
                }
                animate={{
                  width: isLockupActive ? 'auto' : 0,
                  marginLeft: isLockupActive ? gap : 0,
                }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.62,
                  delay: isLockupActive && !prefersReducedMotion ? 0.08 : 0,
                  ease: EASE_LOCKUP,
                }}
              >
                <motion.div
                  className="logo-intro-wordmark"
                  initial={
                    prefersReducedMotion
                      ? { clipPath: 'inset(0 0% 0 0)', x: 0 }
                      : { clipPath: 'inset(0 100% 0 0)', x: -16 }
                  }
                  animate={
                    isLockupActive
                      ? { clipPath: 'inset(0 0% 0 0)', x: 0 }
                      : { clipPath: 'inset(0 100% 0 0)', x: -16 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.72,
                    delay: isLockupActive && !prefersReducedMotion ? 0.14 : 0,
                    ease: EASE_FLOW,
                  }}
                >
                  <motion.span
                    className="logo-intro-word-creative"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: isLockupActive ? 1 : 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.34,
                      delay: isLockupActive && !prefersReducedMotion ? 0.14 : 0,
                      ease: EASE_FLOW,
                    }}
                  >
                    CREATIVE
                  </motion.span>
                  <motion.span
                    className="logo-intro-word-minds"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: -12 }
                    }
                    animate={{
                      opacity: isLockupActive ? 1 : 0,
                      x: isLockupActive ? 0 : -12,
                    }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.44,
                      delay: isLockupActive && !prefersReducedMotion ? 0.36 : 0,
                      ease: EASE_FLOW,
                    }}
                  >
                    MINDS
                  </motion.span>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reference-inspired stepped orange (#F0440B) block wipe into homepage */}
      {showCurtain && !prefersReducedMotion && (
        <div className="logo-intro-curtain" aria-hidden="true">
          {[0, 1, 2, 3].map((colIdx) => (
            <motion.span
              key={colIdx}
              className="logo-intro-curtain-col"
              initial={{ y: '-100%' }}
              animate={{
                y: phase === 'wipeIn' ? '0%' : '100%',
              }}
              transition={{
                duration: phase === 'wipeIn' ? 0.36 : 0.42,
                delay:
                  phase === 'wipeIn'
                    ? colIdx * 0.045
                    : (3 - colIdx) * 0.04,
                ease: EASE_WIPE,
              }}
            />
          ))}
        </div>
      )}

      {isOverlayOpen && (
        <button
          type="button"
          className="logo-intro-skip"
          onClick={dismissNow}
          aria-label="Skip intro animation"
        >
          Skip
        </button>
      )}
    </>
  );
}

export default LogoIntro;
