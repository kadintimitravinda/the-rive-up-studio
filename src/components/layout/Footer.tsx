import { motion } from 'motion/react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import studioLogo from '../../assets/rive-up-logo-crop.jpg';
import '../../styles/footer.css';

const EASE = [0.22, 1, 0.36, 1] as const;
const CONTACT_EMAIL = 'mitravindakadinti@gmail.com';

const STUDIO_LINKS = [
  { label: 'The Studio', href: '#about' },
  { label: 'Expertise', href: '#services' },
  { label: 'Our Creations', href: '#work' },
  { label: 'Our Approach', href: '#process' },
  { label: 'FAQs', href: '#/faqs' },
];

const SERVICE_LINKS = [
  { label: 'Brand & Visual Identity', href: '#services' },
  { label: 'Web Design & Development', href: '#services' },
  { label: 'Digital Products & Applications', href: '#services' },
  { label: 'Software Solutions', href: '#services' },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer" aria-label="Footer">
      <div className="footer-shell">
        <div className="section-inner footer-inner">
          {/* 1. Top Centered CTA — exactly two clean lines, no trailing full stops */}
          <motion.div
            className="footer-cta-area"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            <h2 className="footer-cta-heading">
              <span className="footer-cta-line1">Have an idea?</span>
              <span className="footer-cta-line2">
                Let&apos;s make it <span className="footer-cta-orange">real</span>
              </span>
            </h2>
            <p className="footer-cta-sub">
              Good ideas deserve great design. Let&apos;s create something meaningful
              together
            </p>
            <a href="#contact" className="footer-cta-btn">
              <span>Start a Project</span>
              <span className="footer-cta-btn-icon" aria-hidden="true">
                <ArrowUpRight size={16} strokeWidth={2.2} />
              </span>
            </a>
          </motion.div>

          {/* 2. Oversized low-opacity ghosted background typography */}
          <div className="footer-watermark-wrap" aria-hidden="true">
            <span className="footer-watermark">THE RIVE UP STUDIO</span>
          </div>

          {/* 3. Main 4-Column Footer Grid */}
          <motion.div
            className="footer-columns"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: 0.08, duration: 0.6, ease: EASE }}
          >
            {/* Column 1 — Brand */}
            <div className="footer-brand">
              <a
                href="#top"
                className="footer-logo-row"
                aria-label="THE RIVE UP STUDIO — Back to top"
              >
                <span className="footer-logo-badge">
                  <img
                    src={studioLogo}
                    alt="THE RIVE UP STUDIO logo"
                    className="footer-logo-img"
                    draggable={false}
                  />
                </span>
                <span className="footer-brand-name">THE RIVE UP STUDIO</span>
              </a>
              <p className="footer-tagline">
                A creative and digital studio bringing brands, ideas and technology
                together through thoughtful design and development
              </p>
            </div>

            {/* Column 2 — The Studio */}
            <div className="footer-col">
              <h3 className="footer-col-title">The Studio</h3>
              <ul className="footer-list">
                {STUDIO_LINKS.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="footer-link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 — Our Services */}
            <div className="footer-col">
              <h3 className="footer-col-title">Our Services</h3>
              <ul className="footer-list">
                {SERVICE_LINKS.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="footer-link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4 — Get in Touch */}
            <div className="footer-col footer-col--touch">
              <h3 className="footer-col-title footer-col-title--upper">
                GET IN TOUCH
              </h3>
              <p className="footer-touch-desc">
                Have something in mind? We&apos;d love to hear what you&apos;re thinking.
                Tell us about your next project and let&apos;s explore the possibilities
              </p>
              <a href="#contact" className="footer-touch-btn">
                <span>Start a Conversation</span>
                <ArrowUpRight size={15} strokeWidth={2.1} aria-hidden="true" />
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="footer-touch-email">
                {CONTACT_EMAIL}
              </a>
            </div>
          </motion.div>

          {/* 4. Minimal Bottom Bar */}
          <div className="footer-bottom">
            <span className="footer-legal">
              © 2026 THE RIVE UP STUDIO. All rights reserved
            </span>
            <button
              type="button"
              className="footer-back-top"
              onClick={scrollToTop}
            >
              <span>Back to top</span>
              <ArrowUp size={14} strokeWidth={2.1} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
