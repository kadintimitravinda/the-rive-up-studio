import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../../data/studioData';
import '../../styles/process.css';

export function ProcessSection() {
  return (
    <section id="process" className="process-section" aria-label="Our Approach">
      <div className="section-inner">
        <div className="process-header">
          <div>
            <span className="section-pill process-pill">
              <span
                className="section-pill-dot"
                style={{ backgroundColor: 'var(--black)' }}
              />
              Our Approach
            </span>
            <h2 className="process-title">
              How we bring <em>ideas to life</em>
            </h2>
          </div>

          <p className="process-intro">
            Every great project starts with an idea. From shaping your brand identity to
            building digital experiences and software solutions, here&apos;s how we turn
            your vision into something real.
          </p>
        </div>

        <motion.div
          className="process-stage"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {PROCESS_STEPS.map((step) => (
            <article key={step.index} className="process-step">
              <div>
                <div className="process-step-top">
                  <span className="process-num">{step.index}</span>
                  <span className="process-duration">{step.duration}</span>
                </div>
                <div className="process-phase">{step.phase}</div>
                {step.tagline && (
                  <p className="process-tagline">{step.tagline}</p>
                )}
                <h3 className="process-step-title">{step.title}</h3>
                <p className="process-step-desc">{step.description}</p>
              </div>

              <div className="process-output">
                <span>{step.output}</span>
                <ArrowRight size={14} strokeWidth={2.2} aria-hidden="true" />
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
