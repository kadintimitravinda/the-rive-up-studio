import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useEffect, useState } from 'react';
import {
  AboutSection,
  ContactSection,
  Footer,
  Hero,
  LogoAnimationPreview,
  LogoIntro,
  Navbar,
  ProcessSection,
  ServicesSection,
  WorkSection,
} from './components';
import { ContactPage } from './components/pages/ContactPage';
import { FaqPage } from './components/pages/FaqPage';
import LineGrid from './components/ui/LineGrid';

type ActiveRoute = 'home' | 'contact' | 'faqs';

function resolveRoute(hash: string): ActiveRoute {
  if (hash === '#/contact' || hash === '#/contact/') return 'contact';
  if (hash === '#/faqs' || hash === '#/faqs/') return 'faqs';
  return 'home';
}

export function App() {
  const isLogoPreview =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('preview') === 'logo';

  const [hash, setHash] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.hash : ''
  );

  useEffect(() => {
    const handleHashChange = () => {
      const next = window.location.hash;
      setHash(next);
      const nextRoute = resolveRoute(next);
      if (nextRoute !== 'home') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (next.startsWith('#') && next.length > 1 && next !== '#top') {
        const targetId = next.slice(1);
        window.requestAnimationFrame(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (isLogoPreview) {
    return (
      <MotionConfig reducedMotion="user">
        <LogoAnimationPreview />
      </MotionConfig>
    );
  }

  const route = resolveRoute(hash);

  const goHome = () => {
    window.location.hash = '#top';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <LogoIntro />
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navbar currentPage={route} />

        <AnimatePresence mode="wait" initial={false}>
          {route === 'contact' ? (
            <motion.div
              key="route-contact"
              id="main-content"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <ContactPage onBackHome={goHome} />
            </motion.div>
          ) : route === 'faqs' ? (
            <motion.div
              key="route-faqs"
              id="main-content"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <FaqPage onBackHome={goHome} />
            </motion.div>
          ) : (
            <motion.div
              key="route-home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <main id="main-content">
                <Hero />
                <AboutSection />
                <div className="continuous-grid-band">
                  <div className="continuous-grid-layer" aria-hidden="true">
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
                  <ServicesSection showGrid={false} />
                  <WorkSection />
                </div>
                <ProcessSection />
                <ContactSection />
              </main>
              <Footer />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
