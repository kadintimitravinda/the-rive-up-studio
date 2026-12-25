import { AnimatePresence, motion, useInView } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useRef, useState, type CSSProperties } from 'react';
import LineGrid from '../ui/LineGrid';
import '../../styles/services.css';

interface ExpertiseCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  services: string[];
  /** Visual accent color for bars, dots, and active indicators */
  accent: string;
  /** Accessible high-contrast text tint used on light off-white canvas */
  textAccent: string;
}

const EXPERTISE_CATEGORIES: ExpertiseCategory[] = [
  {
    id: 'brand-visual-identity',
    index: '01',
    title: 'BRAND & VISUAL IDENTITY',
    description:
      'We create distinctive brand identities that give businesses a recognisable voice and visual presence.',
    services: [
      'Logo Design',
      'Brand Identity',
      'Visual Systems',
      'Packaging Design',
      'Graphic Design',
    ],
    accent: '#0755D6',
    textAccent: '#0755D6',
  },
  {
    id: 'web-development',
    index: '02',
    title: 'WEB DESIGN & DEVELOPMENT',
    description:
      'We design and develop engaging digital experiences that look beautiful, work smoothly and connect with people.',
    services: [
      'Website Design',
      'UI/UX Design',
      'Frontend Development',
      'Full-Stack Development',
      'E-commerce Websites',
    ],
    accent: '#08B9E9',
    textAccent: '#067EA1',
  },
  {
    id: 'digital-products-apps',
    index: '03',
    title: 'DIGITAL PRODUCTS & APPLICATIONS',
    description:
      'We craft intuitive web and mobile applications built for clarity, responsiveness and everyday use.',
    services: [
      'Mobile Applications',
      'Web Applications',
      'UI Prototyping',
      'Interactive Experiences',
    ],
    accent: '#F0440B',
    textAccent: '#D93B08',
  },
  {
    id: 'software-solutions',
    index: '04',
    title: 'SOFTWARE SOLUTIONS',
    description:
      'We develop practical digital tools and custom software experiences tailored to different project needs.',
    services: [
      'Custom Software Development',
      'Dashboard Development',
      'Business Tools',
      'Workflow Automation',
    ],
    accent: '#FFB20A',
    textAccent: '#A86E00',
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function ServicesSection({ showGrid = true }: { showGrid?: boolean } = {}) {
  const [openId, setOpenId] = useState<string>(EXPERTISE_CATEGORIES[0].id);
  const introRef = useRef<HTMLDivElement>(null);
  const isIntroInView = useInView(introRef, { once: true, amount: 0.1 });

  const toggleRow = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="services"
      className={`expertise-section ${showGrid ? '' : 'is-shared-grid'}`}
      aria-label="Expertise"
    >
      {/* Fine-line architectural square grid (omitted when sharing continuous parent canvas) */}
      {showGrid && (
        <div className="expertise-dotgrid-layer" aria-hidden="true">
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
      )}

      <div className="section-inner expertise-content-layer">
        {/* Section header */}
        <motion.div
          className="expertise-index-bar"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <span className="expertise-label">
            <span className="expertise-label-dot" aria-hidden="true" />
            <span>EXPERTISE</span>
          </span>
        </motion.div>

        {/* Asymmetric editorial heading & supporting text */}
        <div ref={introRef} className="expertise-intro-grid">
          <motion.h2
            className="expertise-heading"
            initial={{ opacity: 0, y: 22 }}
            animate={isIntroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            WHAT WE DO
            <br />
            <span className="expertise-heading-blue">BEST</span>
          </motion.h2>

          <motion.p
            className="expertise-lead"
            initial={{ opacity: 0, y: 18 }}
            animate={isIntroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ delay: 0.12, duration: 0.6, ease: EASE }}
          >
            Creative thinking meets digital possibilities. We bring design, technology
            and ideas together to build meaningful experiences.
          </motion.p>
        </div>

        {/* Four large editorial interactive service rows */}
        <div className="expertise-list" role="list">
          {EXPERTISE_CATEGORIES.map((category, idx) => {
            const isOpen = openId === category.id;
            const panelId = `expertise-panel-${category.id}`;

            return (
              <motion.article
                key={category.id}
                className={`expertise-row ${isOpen ? 'is-open' : ''}`}
                role="listitem"
                style={
                  {
                    '--exp-accent': category.accent,
                    '--exp-text-accent': category.textAccent,
                  } as CSSProperties
                }
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  delay: idx * 0.06,
                  duration: 0.55,
                  ease: EASE,
                }}
              >
                <button
                  type="button"
                  className="expertise-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleRow(category.id)}
                >
                  <span className="expertise-num">
                    <span className="expertise-num-mark" aria-hidden="true" />
                    <span>{category.index}</span>
                  </span>

                  <span className="expertise-title-wrap">
                    <span className="expertise-title">{category.title}</span>
                    {!isOpen && (
                      <span className="expertise-preview-hint">
                        {category.description}
                      </span>
                    )}
                  </span>

                  <span className="expertise-arrow-btn" aria-hidden="true">
                    <ArrowUpRight size={19} strokeWidth={2} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      className="expertise-detail-overflow"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.36, ease: EASE }}
                    >
                      <div className="expertise-detail-grid">
                        <p className="expertise-desc">{category.description}</p>

                        <ul className="expertise-services-list">
                          {category.services.map((service) => (
                            <li key={service} className="expertise-service-item">
                              <span>{service}</span>
                              <span
                                className="expertise-service-dot"
                                aria-hidden="true"
                              />
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
