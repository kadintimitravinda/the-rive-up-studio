import { AnimatePresence, motion, useInView } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { CreationsMosaicHero } from '../ui/CreationsMosaicHero';
import { DraggableProjectCanvas } from '../ui/DraggableProjectCanvas';
import '../../styles/work.css';

const EASE = [0.22, 1, 0.36, 1] as const;

export function WorkSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(heroRef, { once: true, amount: 0.1 });
  const [galleryOpen, setGalleryOpen] = useState(false);

  return (
    <section id="work" className="creations-section" aria-label="Our Creations">
      <div className="section-inner creations-content-layer">
        {/* Default view: ONLY the Hero 51-inspired split screen */}
        <div ref={heroRef} className="creations-split-hero">
          <div className="creations-hero-copy">
            <motion.span
              className="creations-label"
              initial={{ opacity: 0, y: 12 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <span className="creations-label-dot" aria-hidden="true" />
              <span>OUR CREATIONS</span>
            </motion.span>

            <motion.h2
              className="creations-heading"
              initial={{ opacity: 0, y: 22 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
              transition={{ delay: 0.06, duration: 0.68, ease: EASE }}
            >
              Ideas Made
              <br />
              <em className="creations-heading-blue">Visible</em>
            </motion.h2>

            <motion.p
              className="creations-lead"
              initial={{ opacity: 0, y: 18 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ delay: 0.14, duration: 0.62, ease: EASE }}
            >
              A collection of digital experiences, thoughtful interfaces and creative
              solutions built around real-world needs.
            </motion.p>

            <motion.div
              className="creations-hero-actions"
              initial={{ opacity: 0, y: 14 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ delay: 0.22, duration: 0.58, ease: EASE }}
            >
              <button
                type="button"
                className="pill-action pill-action--dark"
                onClick={() => setGalleryOpen(true)}
              >
                <span>View Projects</span>
                <span className="pill-action-icon" aria-hidden="true">
                  <ArrowUpRight size={16} strokeWidth={2.1} />
                </span>
              </button>
            </motion.div>
          </div>

          <motion.div
            className="creations-hero-mosaic"
            initial={{ opacity: 0, scale: 0.96, x: 24 }}
            animate={
              isHeroInView
                ? { opacity: 1, scale: 1, x: 0 }
                : { opacity: 0, scale: 0.96, x: 24 }
            }
            transition={{ delay: 0.1, duration: 0.8, ease: EASE }}
          >
            <CreationsMosaicHero />
          </motion.div>
        </div>
      </div>

      {/* Dedicated Full-Screen Draggable 12-Project Canvas */}
      <AnimatePresence>
        {galleryOpen && (
          <DraggableProjectCanvas onClose={() => setGalleryOpen(false)} />
        )}
      </AnimatePresence>
    </section>
  );
}
