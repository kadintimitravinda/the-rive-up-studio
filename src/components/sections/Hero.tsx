import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useEffect, useState, type CSSProperties } from 'react';
import { STUDIO_META } from '../../data/studioData';
import { HeroWebMarquee } from '../ui/HeroWebMarquee';
import LineGrid from '../ui/LineGrid';
import '../../styles/hero.css';

interface HeroService {
  id: string;
  label: string;
  /** Brand dot / progress indicator hue */
  accent: string;
  /** High-contrast text hue on #F7F7F5 */
  textAccent: string;
}

const HERO_SERVICES: HeroService[] = [
  {
    id: 'brand-design',
    label: 'Brand Design',
    accent: '#0755D6',
    textAccent: '#0755D6',
  },
  {
    id: 'web-design',
    label: 'Web Design',
    accent: '#08B9E9',
    textAccent: '#067EA1',
  },
  {
    id: 'digital-products',
    label: 'Digital Products',
    accent: '#F0440B',
    textAccent: '#D93B08',
  },
  {
    id: 'software-solutions',
    label: 'Software Solutions',
    accent: '#FFB20A',
    textAccent: '#A66B00',
  },
];

const ROTATE_INTERVAL_MS = 4200;
const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [activeIndex, setActiveIndex] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);

  const activeService = HERO_SERVICES[activeIndex];

  const handleSelect = (idx: number) => {
    setActiveIndex(idx);
    setCycleKey((k) => k + 1);
  };

  useEffect(() => {
    if (prefersReducedMotion) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SERVICES.length);
      setCycleKey((k) => k + 1);
    }, ROTATE_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, cycleKey, prefersReducedMotion]);

  return (
    <section
      id="top"
      className="hero-section"
      aria-label="Home"
      style={
        {
          '--hero-active-accent': activeService.accent,
          '--hero-active-text': activeService.textAccent,
        } as CSSProperties
      }
    >
      {/* Fine-line architectural square grid contained strictly inside Home / Hero */}
      <div className="hero-dotgrid-layer" aria-hidden="true">
        <LineGrid
          cellSize={40}
          lineColor="#1A1A18"
          baseOpacity={0.072}
          activeOpacity={0.14}
          radius={185}
          strength={11.5}
          waveAmplitude={1.15}
        />
      </div>

      <div className="section-inner hero-inner">
        <div className="hero-centered">
          {/* 1. Small branding label */}
          <motion.span
            className="section-pill hero-pill"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: EASE }}
          >
            <span
              className="section-pill-dot"
              style={{ backgroundColor: activeService.accent }}
            />
            {STUDIO_META.tagline}
          </motion.span>

          {/* 2 & 3. Main hero heading + animated service name */}
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.62, ease: EASE }}
          >
            <span className="hero-title-static">
              Work with ideas that stand out in
            </span>

            <span className="hero-rotating-clip" aria-live="polite">
              <AnimatePresence mode="sync" initial={false}>
                <motion.span
                  key={activeService.id}
                  className="hero-rotating-word"
                  style={{ color: activeService.textAccent }}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: '108%' }
                  }
                  animate={{ opacity: 1, y: '0%' }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: '-108%' }
                  }
                  transition={{ duration: 0.52, ease: EASE }}
                >
                  {activeService.label}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h1>

          {/* 4. Animated horizontal website design showcase (part of Hero) */}
          <motion.div
            style={{ width: '100%' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14, duration: 0.72, ease: EASE }}
          >
            <HeroWebMarquee />
          </motion.div>

          {/* 5. Supporting description */}
          <motion.p
            className="hero-desc"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.58, ease: EASE }}
          >
            Visual identities, websites, digital products and custom software shaped
            together so your brand feels unmistakably yours.
          </motion.p>

          {/* 6. CTA buttons */}
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.26, duration: 0.55, ease: EASE }}
          >
            <a href="#work" className="pill-action pill-action--dark">
              <span>Our Creations</span>
              <span className="pill-action-icon" aria-hidden="true">
                <ArrowUpRight size={16} strokeWidth={2.1} />
              </span>
            </a>

            <a href="#process" className="hero-link-quiet">
              How we work
            </a>
          </motion.div>

          {/* 7. Service selectors */}
          <motion.div
            className="hero-selectors"
            role="tablist"
            aria-label="Featured studio disciplines"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.52, ease: EASE }}
          >
            {HERO_SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`hero-selector ${isActive ? 'is-active' : ''}`}
                  style={{ '--sel-accent': service.accent } as CSSProperties}
                  onClick={() => handleSelect(idx)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="hero-selector-active-pill"
                      className="hero-selector-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="hero-selector-dot" aria-hidden="true" />
                  <span className="hero-selector-label">{service.label}</span>
                  {isActive && !prefersReducedMotion && (
                    <span
                      key={`${service.id}-${cycleKey}`}
                      className="hero-selector-progress"
                      style={{ animationDuration: `${ROTATE_INTERVAL_MS}ms` }}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </motion.div>
        </div>

        <div className="hero-footer">
          <a href="#about" className="hero-scroll">
            <span>The Studio</span>
            <ArrowDown size={14} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
