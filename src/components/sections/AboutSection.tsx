import { Heart, Share2, Check, ThumbsUp } from 'lucide-react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { useRef, useState, type ReactNode } from 'react';
import LineGrid from '../ui/LineGrid';
import '../../styles/about.css';

const EASE = [0.22, 1, 0.36, 1] as const;

interface StudioFeature {
  id: string;
  index: string;
  title: string;
  description: string;
  color: string;
  icon: ReactNode;
}

const STUDIO_FEATURES: StudioFeature[] = [
  {
    id: 'creative-thinking',
    index: '01',
    title: 'Creative Thinking',
    description:
      'Fresh perspectives and thoughtful ideas that give every brand a distinct direction.',
    color: '#F0440B',
    icon: (
      <svg
        viewBox="0 0 72 72"
        className="sfeat-svg sfeat-svg--idea"
        fill="none"
        aria-hidden="true"
      >
        <ellipse cx="36" cy="61" rx="13" ry="3.5" fill="rgba(8,8,8,0.08)" />
        <g className="sfeat-rays" stroke="#F0440B" strokeWidth="2.4" strokeLinecap="round">
          <line x1="36" y1="7" x2="36" y2="12" />
          <line x1="16" y1="15" x2="20" y2="19" />
          <line x1="56" y1="15" x2="52" y2="19" />
          <line x1="9" y1="33" x2="14" y2="33" />
          <line x1="63" y1="33" x2="58" y2="33" />
        </g>
        <path
          d="M36 17c-9.4 0-16 6.8-16 15.6 0 6.1 3.3 10.6 6.8 13.7 1.6 1.4 2.4 3.1 2.4 5h13.6c0-1.9.8-3.6 2.4-5 3.5-3.1 6.8-7.6 6.8-13.7C52 23.8 45.4 17 36 17Z"
          fill="#F0440B"
          fillOpacity="0.16"
        />
        <path
          className="sfeat-bulb-core"
          d="M36 22c-5.6 0-10.2 4.3-10.2 10 0 3.7 1.9 6.6 4.2 8.7h12c2.3-2.1 4.2-5 4.2-8.7 0-5.7-4.6-10-10.2-10Z"
          fill="#F0440B"
        />
        <path
          d="M36 17c-9.4 0-16 6.8-16 15.6 0 6.1 3.3 10.6 6.8 13.7 1.6 1.4 2.4 3.1 2.4 5h13.6c0-1.9.8-3.6 2.4-5 3.5-3.1 6.8-7.6 6.8-13.7C52 23.8 45.4 17 36 17Z"
          stroke="#080808"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M32 34.5c1.5-2 2.7-4.8 4-4.8s2.5 2.8 4 4.8"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="29.5" y="51.5" width="13" height="4.5" rx="2" fill="#080808" />
        <path d="M31.5 58.2h9" stroke="#080808" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'distinctive-design',
    index: '02',
    title: 'Distinctive Design',
    description:
      'Memorable visual identities built with purpose, personality and consistency.',
    color: '#0755D6',
    icon: (
      <svg
        viewBox="0 0 72 72"
        className="sfeat-svg sfeat-svg--design"
        fill="none"
        aria-hidden="true"
      >
        <ellipse cx="36" cy="61" rx="16" ry="3.5" fill="rgba(8,8,8,0.08)" />
        <rect
          x="13"
          y="22"
          width="30"
          height="30"
          rx="6"
          transform="rotate(-9 13 22)"
          fill="#0755D6"
          fillOpacity="0.16"
          stroke="#0755D6"
          strokeWidth="1.8"
        />
        <path
          d="M17 48 C 24 21, 46 21, 55 42"
          stroke="#0755D6"
          strokeWidth="2.1"
          strokeDasharray="3 3"
          strokeLinecap="round"
        />
        <g className="sfeat-nib">
          <path
            d="M36 14 L50 38 L42 50 H30 L22 38 L36 14Z"
            fill="#0755D6"
            stroke="#080808"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <line x1="36" y1="14" x2="36" y2="33" stroke="#FFFFFF" strokeWidth="2.1" />
          <circle cx="36" cy="35.5" r="3.4" fill="#FFFFFF" stroke="#080808" strokeWidth="1.8" />
          <rect x="28" y="50" width="16" height="5.5" rx="2" fill="#080808" />
        </g>
        <circle cx="17" cy="48" r="3.2" fill="#FFFFFF" stroke="#0755D6" strokeWidth="2" />
        <circle cx="55" cy="42" r="3.2" fill="#0755D6" />
      </svg>
    ),
  },
  {
    id: 'digital-craft',
    index: '03',
    title: 'Digital Craft',
    description:
      'Beautifully designed websites and digital experiences made for real people.',
    color: '#080808',
    icon: (
      <svg
        viewBox="0 0 72 72"
        className="sfeat-svg sfeat-svg--craft"
        fill="none"
        aria-hidden="true"
      >
        <ellipse cx="36" cy="60" rx="20" ry="3.5" fill="rgba(8,8,8,0.09)" />
        <rect
          x="16"
          y="15"
          width="44"
          height="32"
          rx="6"
          fill="#080808"
          fillOpacity="0.09"
          stroke="rgba(8,8,8,0.22)"
          strokeWidth="1.6"
        />
        <rect
          x="11"
          y="21"
          width="44"
          height="32"
          rx="6"
          fill="#FFFFFF"
          stroke="#080808"
          strokeWidth="2.2"
        />
        <path d="M11 29h44" stroke="#080808" strokeWidth="2" />
        <circle cx="17" cy="25" r="1.4" fill="#080808" />
        <circle cx="22.5" cy="25" r="1.4" fill="rgba(8,8,8,0.35)" />
        <circle cx="28" cy="25" r="1.4" fill="rgba(8,8,8,0.2)" />
        <rect x="17" y="34.5" width="16" height="4" rx="2" fill="#080808" />
        <rect x="17" y="41.5" width="12" height="2.8" rx="1.4" fill="rgba(8,8,8,0.26)" />
        <rect x="17" y="46.2" width="10" height="2.8" rx="1.4" fill="rgba(8,8,8,0.16)" />
        <rect
          x="37"
          y="34.5"
          width="12"
          height="14"
          rx="2.5"
          fill="#080808"
          fillOpacity="0.1"
          stroke="#080808"
          strokeWidth="1.6"
        />
        <g className="sfeat-cursor">
          <path
            d="M45 41 L59 48.5 L52 50.6 L49.6 57.5 L45 41Z"
            fill="#080808"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    ),
  },
  {
    id: 'reliable-delivery',
    index: '04',
    title: 'Reliable Delivery',
    description:
      'Clear communication, careful execution and quality at every stage.',
    color: '#FFB20A',
    icon: (
      <svg
        viewBox="0 0 72 72"
        className="sfeat-svg sfeat-svg--delivery"
        fill="none"
        aria-hidden="true"
      >
        <ellipse cx="36" cy="61" rx="15" ry="3.5" fill="rgba(8,8,8,0.08)" />
        <circle cx="36" cy="34" r="21" fill="#FFB20A" fillOpacity="0.14" />
        <g className="sfeat-dashes" stroke="#FFB20A" strokeWidth="2.4" strokeLinecap="round">
          <line x1="10" y1="27" x2="15" y2="27" />
          <line x1="8" y1="35" x2="13" y2="35" />
          <line x1="11" y1="43" x2="15.5" y2="43" />
        </g>
        <path
          d="M36 14 L53 20.5 V34.8 C53 45.2 45.6 52.3 36 55.8 C26.4 52.3 19 45.2 19 34.8 V20.5 L36 14Z"
          fill="#FFB20A"
          stroke="#080808"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M36 19.2 L48 23.8 V34.4 C48 41.9 42.6 47.4 36 50.2 C29.4 47.4 24 41.9 24 34.4 V23.8 L36 19.2Z"
          fill="#FFFFFF"
          fillOpacity="0.22"
        />
        <path
          className="sfeat-check"
          d="M27.8 35.2 L33.6 41 L45 29.2"
          stroke="#080808"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export function AboutSection() {
  const spreadRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);
  // Observe non-transformed outer wrappers so reveals reliably fire even on anchor jumps
  const isSpreadInView = useInView(spreadRef, { once: true, amount: 0.12 });
  const isStatementInView = useInView(statementRef, { once: true, amount: 0.15 });

  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: 'THE RIVE UP STUDIO',
      text: 'Branding and graphic design studio turning ideas into distinctive visual identities.',
      url: shareUrl,
    };

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        // Ignore user cancel; fall through to clipboard only for unsupported errors
        if (err instanceof DOMException && err.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }

    setShareCopied(true);
    window.setTimeout(() => setShareCopied(false), 2000);
  };

  return (
    <section id="about" className="studio-section" aria-label="The Studio">
      {/* Fine-line architectural square grid contained strictly inside THE STUDIO */}
      <div className="studio-dotgrid-layer" aria-hidden="true">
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

      <div className="section-inner studio-content-layer">
        {/* 1. Preserved section header bar */}
        <motion.div
          className="studio-index-bar"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <span className="studio-label">
            <span className="studio-label-dot" aria-hidden="true" />
            <span>ABOUT THE STUDIO</span>
          </span>
        </motion.div>

        {/* 2. Preserved main About spread (heading + description + Like/Save/Share) */}
        <div ref={spreadRef} className="studio-about-spread">
          <div className="studio-heading-col">
            <h2 className="studio-main-heading">
              <span className="studio-line-clip">
                <motion.span
                  className="studio-line-text"
                  initial={{ opacity: 0, y: '100%' }}
                  animate={
                    isSpreadInView ? { opacity: 1, y: '0%' } : { opacity: 0, y: '100%' }
                  }
                  transition={{ duration: 0.68, ease: EASE }}
                >
                  GOOD IDEAS
                </motion.span>
              </span>

              <span className="studio-line-clip">
                <motion.span
                  className="studio-line-text"
                  initial={{ opacity: 0, y: '100%' }}
                  animate={
                    isSpreadInView ? { opacity: 1, y: '0%' } : { opacity: 0, y: '100%' }
                  }
                  transition={{ delay: 0.08, duration: 0.68, ease: EASE }}
                >
                  DESERVE
                </motion.span>
              </span>

              <span className="studio-line-clip">
                <motion.span
                  className="studio-line-text"
                  initial={{ opacity: 0, y: '100%' }}
                  animate={
                    isSpreadInView ? { opacity: 1, y: '0%' } : { opacity: 0, y: '100%' }
                  }
                  transition={{ delay: 0.16, duration: 0.7, ease: EASE }}
                >
                  <span className="studio-word-blue">
                    GREAT
                    <motion.span
                      className="studio-word-underline"
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      animate={isSpreadInView ? { scaleX: 1 } : { scaleX: 0 }}
                      transition={{ delay: 0.48, duration: 0.56, ease: EASE }}
                    />
                  </span>{' '}
                  <span>DESIGN</span>
                </motion.span>
              </span>
            </h2>
          </div>

          <div className="studio-copy-col">
            <motion.p
              className="studio-lead-copy"
              initial={{ opacity: 0, y: 20 }}
              animate={isSpreadInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.2, duration: 0.65, ease: EASE }}
            >
              We are a branding and graphic design studio turning ideas into distinctive
              visual identities. From the first spark of an idea to the final detail, we
              create thoughtful designs that help brands stand out and connect with
              people.
            </motion.p>

            <motion.div
              className="studio-support-row"
              initial={{ opacity: 0, y: 14 }}
              animate={isSpreadInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ delay: 0.34, duration: 0.58, ease: EASE }}
            >
              <div className="studio-action-group" role="group" aria-label="Studio actions">
                <motion.button
                  type="button"
                  className={`studio-icon-btn ${liked ? 'is-liked' : ''}`}
                  aria-label={liked ? 'Unlike The Rive Up Studio' : 'Like The Rive Up Studio'}
                  aria-pressed={liked}
                  onClick={() => setLiked((prev) => !prev)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                >
                  <ThumbsUp
                    size={16}
                    strokeWidth={1.9}
                    fill={liked ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                </motion.button>

                <motion.button
                  type="button"
                  className={`studio-icon-btn ${saved ? 'is-saved' : ''}`}
                  aria-label={saved ? 'Remove from saved' : 'Save The Rive Up Studio'}
                  aria-pressed={saved}
                  onClick={() => setSaved((prev) => !prev)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                >
                  <Heart
                    size={16}
                    strokeWidth={1.9}
                    fill={saved ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                </motion.button>

                <motion.button
                  type="button"
                  className={`studio-icon-btn ${shareCopied ? 'is-copied' : ''}`}
                  aria-label={shareCopied ? 'Link copied to clipboard' : 'Share website'}
                  onClick={handleShare}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                >
                  {shareCopied ? (
                    <Check size={16} strokeWidth={2.2} aria-hidden="true" />
                  ) : (
                    <Share2 size={16} strokeWidth={1.9} aria-hidden="true" />
                  )}
                </motion.button>

                <AnimatePresence>
                  {shareCopied && (
                    <motion.span
                      className="studio-copied-note"
                      role="status"
                      aria-live="polite"
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -4 }}
                      transition={{ duration: 0.2 }}
                    >
                      Copied
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>

        {/* 3. Editorial Studio Statement (left) + Four Animated Features 2x2 Grid (right) */}
        <div ref={statementRef} className="studio-lower-grid">
          <motion.p
            className="studio-statement"
            initial={{ opacity: 0, y: 24 }}
            animate={isStatementInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.72, ease: EASE }}
          >
            We bring{' '}
            <em className="studio-accent studio-accent--blue">brand identity</em>,{' '}
            <em className="studio-accent studio-accent--cyan">web design</em>,{' '}
            <em className="studio-accent studio-accent--orange">digital products</em> and{' '}
            <em className="studio-accent studio-accent--yellow">custom software</em>{' '}
            together under one roof — working closely with founders and teams to create
            work that feels clear, considered and unmistakably theirs.
          </motion.p>

          <div className="studio-features-grid" role="list" aria-label="Studio strengths">
            {STUDIO_FEATURES.map((feature, idx) => (
              <motion.article
                key={feature.id}
                className="sfeat-item"
                role="listitem"
                initial={{ opacity: 0, y: 22 }}
                animate={
                  isStatementInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }
                }
                transition={{
                  delay: 0.1 + idx * 0.08,
                  duration: 0.62,
                  ease: EASE,
                }}
              >
                <div className="sfeat-icon-wrap">{feature.icon}</div>
                <h3 className="sfeat-title">{feature.title}</h3>
                <p className="sfeat-desc">{feature.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
