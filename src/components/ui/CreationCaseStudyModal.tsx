import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { useEffect } from 'react';
import type { CreationProject } from '../../data/creationsData';
import { CreationMockup } from './CreationMockup';
import './CreationCaseStudyModal.css';

interface CreationCaseStudyModalProps {
  project: CreationProject | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onDiscuss?: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function CreationCaseStudyModal({
  project,
  onClose,
  onPrev,
  onNext,
  onDiscuss,
}: CreationCaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onNext, onPrev, project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="csm-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="csm-title"
        >
          <motion.div
            key={project.id}
            className="csm-panel"
            initial={{ opacity: 0, y: 28, scale: 0.975 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.42, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top floating bar */}
            <div className="csm-topbar">
              <div className="csm-topbar-meta">
                <span
                  className="csm-accent-dot"
                  style={{ backgroundColor: project.accent }}
                />
                <span>{project.index}</span>
                <span className="csm-tag-pill">{project.referenceLabel}</span>
              </div>

              <button
                type="button"
                className="csm-close-btn"
                onClick={onClose}
                aria-label="Close case study"
              >
                <X size={18} strokeWidth={2} />
              </button>
            </div>

            <div className="csm-scroll">
              {/* Hero mockup showcase */}
              <div className="csm-hero-stage" style={{ background: project.stageBg }}>
                <CreationMockup id={project.id} variant="detail" />
              </div>

              {/* Header + overview */}
              <div className="csm-body">
                <div className="csm-head-grid">
                  <div>
                    <span className="csm-category">{project.category}</span>
                    <h2 id="csm-title" className="csm-title">
                      {project.title}
                    </h2>
                    <p className="csm-subtitle">{project.subtitle}</p>
                  </div>

                  <p className="csm-overview">{project.overview}</p>
                </div>

                {/* Design objectives + Palette */}
                <div className="csm-details-grid">
                  <div className="csm-block">
                    <h3 className="csm-block-label">Design Objectives</h3>
                    <ul className="csm-objectives">
                      {project.objectives.map((obj, idx) => (
                        <li key={obj}>
                          <span
                            className="csm-obj-num"
                            style={{ color: project.accent }}
                          >
                            0{idx + 1}
                          </span>
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="csm-block">
                    <h3 className="csm-block-label">Visual Palette</h3>
                    <div className="csm-swatches">
                      {project.palette.map((swatch) => (
                        <div key={swatch.hex} className="csm-swatch">
                          <span
                            className="csm-swatch-chip"
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <span className="csm-swatch-name">{swatch.name}</span>
                          <span className="csm-swatch-hex">{swatch.hex}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Main screens & presentation */}
                <div className="csm-block">
                  <h3 className="csm-block-label">Main Screens &amp; Architecture</h3>
                  <div className="csm-screens-grid">
                    {project.screens.map((screen, idx) => (
                      <div key={screen.label} className="csm-screen-card">
                        <span
                          className="csm-screen-idx"
                          style={{ backgroundColor: project.accent }}
                        />
                        <h4 className="csm-screen-title">
                          0{idx + 1} · {screen.label}
                        </h4>
                        <p className="csm-screen-detail">{screen.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Final design presentation note */}
                <div className="csm-final-box">
                  <p>{project.finalNotes}</p>
                  <a
                    href="#contact"
                    className="pill-action pill-action--dark"
                    onClick={() => {
                      onClose();
                      onDiscuss?.();
                    }}
                  >
                    <span>Discuss a project</span>
                    <span className="pill-action-icon" aria-hidden="true">
                      <ArrowUpRight size={15} strokeWidth={2.2} />
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Prev / Next case-study navigation */}
            <div className="csm-footer">
              <button type="button" className="csm-nav-btn" onClick={onPrev}>
                <ArrowLeft size={16} strokeWidth={2} />
                <span>Previous</span>
              </button>
              <button type="button" className="csm-nav-btn" onClick={onNext}>
                <span>Next Project</span>
                <ArrowRight size={16} strokeWidth={2} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default CreationCaseStudyModal;
