import { ArrowUpRight } from 'lucide-react';
import { useMemo } from 'react';
import studioLogo from '../../assets/rive-up-logo-crop.jpg';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useScrolled } from '../../hooks/useScrolled';
import PillNav, { type PillNavItem } from '../ui/PillNav';
import '../../styles/navbar.css';

interface NavbarProps {
  currentPage?: 'home' | 'contact' | 'faqs';
}

const PILL_NAV_ITEMS: PillNavItem[] = [
  { label: 'The Studio', href: '#about', ariaLabel: 'Go to The Studio section' },
  { label: 'Expertise', href: '#services', ariaLabel: 'Go to Expertise section' },
  {
    label: 'Our Creations',
    href: '#work',
    ariaLabel: 'Go to Our Creations section',
  },
  {
    label: 'Our Approach',
    href: '#process',
    ariaLabel: 'Go to Our Approach section',
  },
  { label: 'Contact', href: '#/contact', ariaLabel: 'Open dedicated Contact page' },
];

const SECTION_IDS = ['about', 'services', 'work', 'process', 'contact'];

export function Navbar({ currentPage = 'home' }: NavbarProps) {
  const isScrolled = useScrolled(24);
  const activeSection = useActiveSection(SECTION_IDS);

  const activeHref = useMemo(() => {
    if (currentPage === 'contact') return '#/contact';
    if (currentPage === 'faqs') return '#/faqs';
    if (activeSection === 'top') return '#about';
    return `#${activeSection}`;
  }, [activeSection, currentPage]);

  const brandLogoNode = (
    <span className="nav-logo-badge">
      <img
        src={studioLogo}
        alt="THE RIVE UP STUDIO logo"
        className="nav-logo-img"
      />
    </span>
  );

  return (
    <div className="navbar-float-wrap">
      {/* Desktop: Dark charcoal pill navbar with official ReactBits PillNav centered */}
      <header
        className={`navbar-pill ${isScrolled ? 'is-scrolled' : ''}`}
        role="banner"
      >
        {/* Left: Original untouched logo + "Creative Minds" (no subtitle) */}
        <a
          href="#top"
          className="nav-brand"
          aria-label="THE RIVE UP STUDIO — Creative Minds"
        >
          {brandLogoNode}
          <span className="nav-brand-wordmark">
            <span className="nav-brand-creative">Creative</span>
            <span className="nav-brand-minds">Minds</span>
          </span>
        </a>

        {/* Center: Official ReactBits PillNav */}
        <div className="nav-pill-center" data-pill-theme="multicolor">
          <PillNav
            items={PILL_NAV_ITEMS}
            activeHref={activeHref}
            theme="dark"
            layout="joined"
            size="md"
            surface="none"
            itemStyle="plain"
            hoverEffect="fill"
            indicator="dot"
            textColor="#F7F7F5"
            collapse="never"
            intro={false}
            ariaLabel="Primary navigation"
          />
        </div>

        {/* Right: Subtle FAQs pill + White rounded pill CTA ("Let's Create ↗") */}
        <div className="nav-right">
          <a
            href="#/faqs"
            className={`nav-faq-pill ${currentPage === 'faqs' ? 'is-active' : ''}`}
            aria-current={currentPage === 'faqs' ? 'page' : undefined}
          >
            FAQs
          </a>
          <a href="#/contact" className="nav-cta">
            <span>Let&apos;s Create</span>
            <span className="nav-cta-arrow" aria-hidden="true">
              <ArrowUpRight size={16} strokeWidth={2.1} />
            </span>
          </a>
        </div>
      </header>

      {/* Tablet & Mobile: Official ReactBits PillNav morphing drawer */}
      <div className="navbar-mobile-only" data-pill-theme="multicolor">
        <span className="mobile-brand-label" aria-hidden="true">
          <span className="nav-brand-creative">Creative</span>
          <span className="nav-brand-minds">Minds</span>
        </span>
        <PillNav
          logo={studioLogo}
          logoAlt="THE RIVE UP STUDIO"
          logoHref="#top"
          items={[
            ...PILL_NAV_ITEMS,
            { label: 'FAQs', href: '#/faqs', ariaLabel: 'Open Frequently Asked Questions' },
            { label: "Let's Create ↗", href: '#/contact', ariaLabel: "Let's Create" },
          ]}
          activeHref={activeHref}
          theme="dark"
          layout="joined"
          size="md"
          surface="glass"
          itemStyle="plain"
          hoverEffect="fill"
          indicator="dot"
          barColor="rgba(20, 21, 25, 0.96)"
          textColor="#F7F7F5"
          collapse="always"
          intro={false}
          ariaLabel="Mobile navigation"
        />
      </div>
    </div>
  );
}
