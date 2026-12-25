import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import officialLogo from '../../assets/rive-up-logo-crop.jpg';
import LineGrid from '../ui/LineGrid';
import '../../styles/faq-page.css';

interface FaqPageProps {
  onBackHome: () => void;
}

interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'services',
    number: '1.',
    question: 'What services does THE RIVE UP STUDIO offer?',
    answer:
      'We offer brand and visual identity design, graphic design, website design and development, digital products and applications, and custom software solutions.',
  },
  {
    id: 'start',
    number: '2.',
    question: 'How do I start a project with your studio?',
    answer:
      "Simply reach out through our Contact section and tell us about your idea, goals and requirements. We'll discuss your needs and the best way to move forward.",
  },
  {
    id: 'timeline',
    number: '3.',
    question: 'How long does a project usually take?',
    answer:
      "Project timelines depend on the scope, complexity and requirements. Once we understand your project, we'll share an estimated timeline before starting.",
  },
  {
    id: 'revisions',
    number: '4.',
    question: 'Can I request changes or revisions?',
    answer:
      'Yes. We collaborate with you throughout the process and gather feedback at important stages to refine the final result. Revision scope will be discussed at the beginning of the project.',
  },
  {
    id: 'deliverables',
    number: '5.',
    question: 'What do I receive when my project is completed?',
    answer:
      "Depending on your project, you'll receive the finalized design files, website or application, and relevant project deliverables agreed upon before development.",
  },
  {
    id: 'web-and-mobile',
    number: '6.',
    question: 'Do you design and develop both websites and mobile applications?',
    answer:
      'Yes. We work on website design, responsive web development, web applications and mobile application interfaces and development.',
  },
  {
    id: 'custom-software',
    number: '7.',
    question: 'Can you create custom software for my business?',
    answer:
      'Yes. We can discuss your requirements and build tailored software solutions, dashboards and business tools based on your needs.',
  },
  {
    id: 'pricing',
    number: '8.',
    question: 'How can I discuss project pricing?',
    answer:
      "Every project has different requirements. Contact us with your project details, and we'll discuss the scope and provide a suitable quotation.",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function FaqPage({ onBackHome }: FaqPageProps) {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <div className="faq-page">
      {/* Subtle continuous architectural line-grid matching the studio canvas */}
      <div className="faq-grid-layer" aria-hidden="true">
        <LineGrid
          cellSize={40}
          lineColor="#1A1A18"
          baseOpacity={0.052}
          activeOpacity={0.11}
          radius={185}
          strength={9.5}
          waveAmplitude={0.95}
        />
      </div>

      <main className="section-inner faq-main">
        <div className="faq-layout">
          {/* LEFT COLUMN — Label, heading, intro, contact card */}
          <motion.div
            className="faq-left"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div>
              <span className="faq-kicker">
                <i className="faq-bracket faq-bracket--tl" aria-hidden="true" />
                <span>FAQs</span>
                <i className="faq-bracket faq-bracket--tr" aria-hidden="true" />
                <i className="faq-bracket faq-bracket--bl" aria-hidden="true" />
                <i className="faq-bracket faq-bracket--br" aria-hidden="true" />
              </span>

              <h1 className="faq-heading">
                <span className="faq-heading-primary">Have questions,</span>
                <span className="faq-heading-secondary">We got answers.</span>
              </h1>

              <p className="faq-lead">
                Everything you need to know about working with our studio, our creative
                process and the services we offer.
              </p>
            </div>

            {/* Subtle rounded contact card */}
            <div className="faq-contact-card">
              <h2 className="faq-card-title">Can&apos;t find your answer?</h2>
              <p className="faq-card-desc">
                Have something specific in mind? Get in touch and let&apos;s discuss your
                project.
              </p>
              <a href="#/contact" className="faq-contact-btn">
                <span>Contact us</span>
                <span className="faq-contact-btn-icon" aria-hidden="true">
                  <ArrowUpRight size={14} strokeWidth={2.2} />
                </span>
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN — Minimal single-open accordion */}
          <motion.div
            className="faq-right"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.65, ease: EASE }}
          >
            <div className="faq-list" role="region" aria-label="Frequently asked questions">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-answer-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className={`faq-item ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                    >
                      <span className="faq-question">
                        <span className="faq-q-num">{item.number}</span>
                        <span>{item.question}</span>
                      </span>

                      <span className="faq-icon" aria-hidden="true">
                        {isOpen ? (
                          <Minus size={18} strokeWidth={1.8} />
                        ) : (
                          <Plus size={18} strokeWidth={1.8} />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          className="faq-panel"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.34, ease: EASE }}
                        >
                          <p className="faq-answer">{item.answer}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </main>

      {/* Minimal FAQ Page Footer with clear Back to Home action */}
      <footer className="faq-footer">
        <div className="section-inner faq-footer-inner">
          <div className="faq-footer-brand">
            <img
              src={officialLogo}
              alt="THE RIVE UP STUDIO"
              className="faq-footer-logo"
              draggable={false}
            />
            <span className="faq-footer-name">THE RIVE UP STUDIO</span>
          </div>

          <button type="button" className="faq-back-home" onClick={onBackHome}>
            <ArrowLeft size={14} strokeWidth={2.1} aria-hidden="true" />
            <span>Back to Home</span>
          </button>
        </div>
      </footer>
    </div>
  );
}

export default FaqPage;
