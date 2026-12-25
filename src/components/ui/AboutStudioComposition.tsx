import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { useRef, type PointerEvent as ReactPointerEvent } from 'react';
import officialLogo from '../../assets/rive-up-logo-crop.jpg';
import './AboutStudioComposition.css';

const EASE = [0.22, 1, 0.36, 1] as const;

const SWATCHES = [
  { hex: '#0755D6', name: 'Blue' },
  { hex: '#08B9E9', name: 'Cyan' },
  { hex: '#F0440B', name: 'Orange' },
  { hex: '#FFB20A', name: 'Yellow' },
];

export function AboutStudioComposition() {
  const stageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(stageRef, { once: true, amount: 0.12 });
  const reduced = useReducedMotion() ?? false;

  // Very subtle cursor-linked depth shift across the four studio objects
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const sx = useSpring(rawX, { stiffness: 70, damping: 22, mass: 0.6 });
  const sy = useSpring(rawY, { stiffness: 70, damping: 22, mass: 0.6 });

  const idX = useTransform(sx, [-1, 1], [-5, 5]);
  const idY = useTransform(sy, [-1, 1], [-4, 4]);
  const webX = useTransform(sx, [-1, 1], [4, -4]);
  const webY = useTransform(sy, [-1, 1], [-3, 3]);
  const lapX = useTransform(sx, [-1, 1], [-7, 7]);
  const lapY = useTransform(sy, [-1, 1], [4, -4]);
  const phoneX = useTransform(sx, [-1, 1], [8, -8]);
  const phoneY = useTransform(sy, [-1, 1], [6, -6]);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType === 'touch') return;
    const node = stageRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawX.set(Math.max(-1, Math.min(1, nx)));
    rawY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      ref={stageRef}
      className="asc-stage"
      aria-label="Studio capabilities showcase: brand identity, web design, mobile applications, and custom software"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* 01 — BRAND & VISUAL IDENTITY SPECIMEN */}
      <motion.div
        className="asc-slot asc-slot--identity"
        style={reduced ? undefined : { x: idX, y: idY }}
      >
        <motion.figure
          className="asc-object asc-identity"
          initial={reduced ? { opacity: 1, y: 0, rotate: -1.6 } : { opacity: 0, y: 26, rotate: -3.2 }}
          animate={
            isInView
              ? { opacity: 1, y: 0, rotate: -1.6 }
              : { opacity: 0, y: 26, rotate: -3.2 }
          }
          transition={{ delay: 0.08, duration: 0.72, ease: EASE }}
          whileHover={
            reduced
              ? undefined
              : {
                  y: -8,
                  rotate: -0.2,
                  scale: 1.02,
                  transition: { type: 'spring', stiffness: 280, damping: 22 },
                }
          }
        >
          <div className="asc-identity-sheet">
            <div className="asc-sheet-top">
              <span className="asc-reg-mark" aria-hidden="true" />
              <span className="asc-sheet-meta">IDENTITY SYSTEM</span>
            </div>

            <div className="asc-identity-core">
              <div className="asc-logo-plate">
                <img
                  src={officialLogo}
                  alt="The Rive Up Studio official logo"
                  className="asc-official-logo"
                  draggable={false}
                />
              </div>

              <div className="asc-type-specimen" aria-hidden="true">
                <span className="asc-type-aa">
                  Aa<em className="asc-type-italic">Rr</em>
                </span>
                <span className="asc-type-rule" />
                <span className="asc-type-caption">ARCHIVO · NEWSREADER</span>
              </div>
            </div>

            <div className="asc-swatches" aria-hidden="true">
              {SWATCHES.map((s) => (
                <div key={s.hex} className="asc-swatch">
                  <span
                    className="asc-swatch-chip"
                    style={{ backgroundColor: s.hex }}
                  />
                  <span className="asc-swatch-hex">{s.hex}</span>
                </div>
              ))}
            </div>
          </div>

          <figcaption className="asc-tag">
            <span className="asc-tag-dot" style={{ backgroundColor: '#0755D6' }} />
            <span>01 · Brand &amp; Identity</span>
          </figcaption>
        </motion.figure>
      </motion.div>

      {/* 02 — DESKTOP BROWSER: REFINED WEBSITE DESIGN */}
      <motion.div
        className="asc-slot asc-slot--browser"
        style={reduced ? undefined : { x: webX, y: webY }}
      >
        <motion.figure
          className="asc-object asc-browser"
          initial={reduced ? { opacity: 1, y: 0, rotate: 0.8 } : { opacity: 0, y: 30, rotate: 2 }}
          animate={
            isInView
              ? { opacity: 1, y: 0, rotate: 0.8 }
              : { opacity: 0, y: 30, rotate: 2 }
          }
          transition={{ delay: 0.02, duration: 0.76, ease: EASE }}
          whileHover={
            reduced
              ? undefined
              : {
                  y: -8,
                  rotate: 0,
                  scale: 1.018,
                  transition: { type: 'spring', stiffness: 280, damping: 22 },
                }
          }
        >
          <div className="asc-browser-frame" aria-hidden="true">
            {/* Minimal dark browser chrome */}
            <div className="asc-browser-bar">
              <div className="asc-chrome-dots">
                <span />
                <span />
                <span />
              </div>
              <div className="asc-browser-url">riveup.studio</div>
              <div className="asc-browser-bar-spacer" />
            </div>

            {/* Editorial website viewport */}
            <div className="asc-web-canvas">
              <div className="asc-web-nav">
                <span className="asc-web-brand">
                  <i />
                  <b />
                </span>
                <div className="asc-web-nav-links">
                  <span />
                  <span />
                  <span />
                  <span className="asc-web-nav-cta" />
                </div>
              </div>

              <div className="asc-web-hero">
                <div className="asc-web-hero-copy">
                  <span className="asc-web-eyebrow" />
                  <span className="asc-web-h1 asc-web-h1--wide" />
                  <span className="asc-web-h1 asc-web-h1--accent" />
                  <span className="asc-web-p" />
                  <span className="asc-web-p asc-web-p--short" />
                  <div className="asc-web-btn-row">
                    <span className="asc-web-btn-primary" />
                    <span className="asc-web-btn-ghost" />
                  </div>
                </div>

                <div className="asc-web-hero-art">
                  <div className="asc-art-card asc-art-card--blue" />
                  <div className="asc-art-card asc-art-card--dark">
                    <span className="asc-art-pill asc-art-pill--yellow" />
                    <span className="asc-art-ring" />
                  </div>
                </div>
              </div>

              <div className="asc-web-strip">
                <div className="asc-web-tile">
                  <span className="asc-tile-bar" style={{ backgroundColor: '#0755D6' }} />
                  <span className="asc-tile-line" />
                  <span className="asc-tile-line asc-tile-line--short" />
                </div>
                <div className="asc-web-tile">
                  <span className="asc-tile-bar" style={{ backgroundColor: '#08B9E9' }} />
                  <span className="asc-tile-line" />
                  <span className="asc-tile-line asc-tile-line--short" />
                </div>
                <div className="asc-web-tile">
                  <span className="asc-tile-bar" style={{ backgroundColor: '#F0440B' }} />
                  <span className="asc-tile-line" />
                  <span className="asc-tile-line asc-tile-line--short" />
                </div>
              </div>
            </div>
          </div>

          <figcaption className="asc-tag asc-tag--right">
            <span className="asc-tag-dot" style={{ backgroundColor: '#08B9E9' }} />
            <span>02 · Web Design &amp; Dev</span>
          </figcaption>
        </motion.figure>
      </motion.div>

      {/* 04 — LAPTOP: CUSTOM SOFTWARE DASHBOARD */}
      <motion.div
        className="asc-slot asc-slot--laptop"
        style={reduced ? undefined : { x: lapX, y: lapY }}
      >
        <motion.figure
          className="asc-object asc-laptop"
          initial={reduced ? { opacity: 1, y: 0, rotate: 0.6 } : { opacity: 0, y: 34, rotate: 1.8 }}
          animate={
            isInView
              ? { opacity: 1, y: 0, rotate: 0.6 }
              : { opacity: 0, y: 34, rotate: 1.8 }
          }
          transition={{ delay: 0.16, duration: 0.78, ease: EASE }}
          whileHover={
            reduced
              ? undefined
              : {
                  y: -9,
                  rotate: 0,
                  scale: 1.022,
                  transition: { type: 'spring', stiffness: 280, damping: 22 },
                }
          }
        >
          <div className="asc-laptop-hardware" aria-hidden="true">
            <div className="asc-laptop-lid">
              <span className="asc-laptop-cam" />
              <div className="asc-laptop-screen">
                <div className="asc-dash-shell">
                  {/* Slim dark workspace sidebar */}
                  <aside className="asc-dash-nav">
                    <span className="asc-dash-logo" />
                    <span className="asc-dash-nav-item is-active" />
                    <span className="asc-dash-nav-item" />
                    <span className="asc-dash-nav-item" />
                    <span className="asc-dash-nav-item" />
                  </aside>

                  {/* Dashboard workspace */}
                  <div className="asc-dash-main">
                    <div className="asc-dash-topbar">
                      <span className="asc-dash-title" />
                      <span className="asc-dash-avatar" />
                    </div>

                    <div className="asc-dash-kpis">
                      <div className="asc-kpi-card">
                        <span className="asc-kpi-dot" style={{ backgroundColor: '#0755D6' }} />
                        <span className="asc-kpi-line asc-kpi-line--lg" />
                        <span className="asc-kpi-line" />
                      </div>
                      <div className="asc-kpi-card">
                        <span className="asc-kpi-dot" style={{ backgroundColor: '#F0440B' }} />
                        <span className="asc-kpi-line asc-kpi-line--lg" />
                        <span className="asc-kpi-line" />
                      </div>
                      <div className="asc-kpi-card">
                        <span className="asc-kpi-dot" style={{ backgroundColor: '#FFB20A' }} />
                        <span className="asc-kpi-line asc-kpi-line--lg" />
                        <span className="asc-kpi-line" />
                      </div>
                    </div>

                    <div className="asc-dash-chart-box">
                      <svg
                        viewBox="0 0 240 66"
                        className="asc-dash-svg"
                        preserveAspectRatio="none"
                      >
                        <defs>
                          <linearGradient id="ascChartFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#08B9E9" stopOpacity="0.28" />
                            <stop offset="100%" stopColor="#0755D6" stopOpacity="0.02" />
                          </linearGradient>
                        </defs>
                        <line x1="0" y1="22" x2="240" y2="22" stroke="rgba(8,8,8,0.06)" strokeWidth="1" />
                        <line x1="0" y1="44" x2="240" y2="44" stroke="rgba(8,8,8,0.06)" strokeWidth="1" />
                        <path
                          d="M0 54 C 24 48, 42 30, 68 34 C 94 38, 114 14, 144 20 C 172 26, 198 10, 240 16 L 240 66 L 0 66 Z"
                          fill="url(#ascChartFill)"
                        />
                        <path
                          d="M0 54 C 24 48, 42 30, 68 34 C 94 38, 114 14, 144 20 C 172 26, 198 10, 240 16"
                          fill="none"
                          stroke="#0755D6"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                        <circle cx="144" cy="20" r="3.6" fill="#F0440B" stroke="#FFFFFF" strokeWidth="1.4" />
                        <circle cx="240" cy="16" r="3.2" fill="#08B9E9" stroke="#FFFFFF" strokeWidth="1.2" />
                      </svg>
                    </div>

                    <div className="asc-dash-rows">
                      <div className="asc-dash-row">
                        <i style={{ backgroundColor: '#0755D6' }} />
                        <span className="asc-row-bar" style={{ width: '58%' }} />
                        <span className="asc-row-track">
                          <em style={{ width: '74%', backgroundColor: '#08B9E9' }} />
                        </span>
                      </div>
                      <div className="asc-dash-row">
                        <i style={{ backgroundColor: '#F0440B' }} />
                        <span className="asc-row-bar" style={{ width: '46%' }} />
                        <span className="asc-row-track">
                          <em style={{ width: '52%', backgroundColor: '#FFB20A' }} />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <span className="asc-screen-glare" />
              </div>
            </div>

            {/* Metallic tapered laptop base deck */}
            <div className="asc-laptop-base">
              <span className="asc-laptop-notch" />
            </div>
            <div className="asc-laptop-shadow" />
          </div>

          <figcaption className="asc-tag">
            <span className="asc-tag-dot" style={{ backgroundColor: '#FFB20A' }} />
            <span>04 · Software Solutions</span>
          </figcaption>
        </motion.figure>
      </motion.div>

      {/* 03 — SMARTPHONE: POLISHED MOBILE APP INTERFACE */}
      <motion.div
        className="asc-slot asc-slot--phone"
        style={reduced ? undefined : { x: phoneX, y: phoneY }}
      >
        <motion.figure
          className="asc-object asc-phone"
          initial={reduced ? { opacity: 1, y: 0, rotate: 2.2 } : { opacity: 0, y: 38, rotate: 4 }}
          animate={
            isInView
              ? { opacity: 1, y: 0, rotate: 2.2 }
              : { opacity: 0, y: 38, rotate: 4 }
          }
          transition={{ delay: 0.24, duration: 0.78, ease: EASE }}
          whileHover={
            reduced
              ? undefined
              : {
                  y: -10,
                  rotate: 0.4,
                  scale: 1.03,
                  transition: { type: 'spring', stiffness: 280, damping: 22 },
                }
          }
        >
          <div className="asc-phone-chassis" aria-hidden="true">
            <span className="asc-phone-btn asc-phone-btn--l1" />
            <span className="asc-phone-btn asc-phone-btn--l2" />
            <span className="asc-phone-btn asc-phone-btn--r1" />

            <div className="asc-phone-screen">
              <div className="asc-phone-island" />

              <div className="asc-app-header">
                <span className="asc-app-title" />
                <span className="asc-app-dot" />
              </div>

              <div className="asc-app-hero-card">
                <div className="asc-app-hero-top">
                  <span className="asc-app-chip" />
                  <span className="asc-app-pulse" />
                </div>
                <span className="asc-app-hero-line" />
                <span className="asc-app-hero-line asc-app-hero-line--sm" />
                <span className="asc-app-cta-pill" />
              </div>

              <div className="asc-app-mini-grid">
                <div className="asc-app-mini-card">
                  <span className="asc-app-mini-dot" style={{ backgroundColor: '#08B9E9' }} />
                  <span className="asc-app-mini-line" />
                </div>
                <div className="asc-app-mini-card">
                  <span className="asc-app-mini-dot" style={{ backgroundColor: '#FFB20A' }} />
                  <span className="asc-app-mini-line" />
                </div>
              </div>

              <div className="asc-app-feed">
                <div className="asc-app-feed-row">
                  <i style={{ backgroundColor: '#0755D6' }} />
                  <span />
                </div>
                <div className="asc-app-feed-row">
                  <i style={{ backgroundColor: '#F0440B' }} />
                  <span />
                </div>
              </div>

              <div className="asc-app-tabbar">
                <span className="is-on" />
                <span />
                <span />
                <span />
              </div>
              <span className="asc-phone-home" />
              <span className="asc-screen-glare" />
            </div>
          </div>

          <figcaption className="asc-tag asc-tag--center">
            <span className="asc-tag-dot" style={{ backgroundColor: '#F0440B' }} />
            <span>03 · Digital Products</span>
          </figcaption>
        </motion.figure>
      </motion.div>
    </div>
  );
}

export default AboutStudioComposition;
