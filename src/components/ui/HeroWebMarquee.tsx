import { type CSSProperties } from 'react';
import agencyImg from '../../assets/marquee/agency.jpg';
import architectureImg from '../../assets/marquee/architecture.jpg';
import ecommerceImg from '../../assets/marquee/ecommerce.jpg';
import fashionImg from '../../assets/marquee/fashion.jpg';
import portfolioImg from '../../assets/marquee/portfolio.jpg';
import restaurantImg from '../../assets/marquee/restaurant.jpg';
import saasImg from '../../assets/marquee/saas.jpg';
import skincareImg from '../../assets/marquee/skincare.jpg';
import './HeroWebMarquee.css';

interface ShowcaseCard {
  id: string;
  title: string;
  category: string;
  tag: string;
  image: string;
  alt: string;
  accent: string;
  widthClass: string;
  offsetPx: number;
  floatDelay: string;
}

const SHOWCASE_CARDS: ShowcaseCard[] = [
  {
    id: 'fashion',
    title: 'Atelier Solis',
    category: 'Luxury Fashion · Editorial',
    tag: 'Web Design',
    image: fashionImg,
    alt: 'Luxury fashion and couture editorial website mockup inside a minimalist browser window',
    accent: '#080808',
    widthClass: 'hwm-card--lg',
    offsetPx: 0,
    floatDelay: '0s',
  },
  {
    id: 'skincare',
    title: 'Quiet Radiance',
    category: 'Skincare & Beauty · Storefront',
    tag: 'Brand & Web',
    image: skincareImg,
    alt: 'Premium botanical skincare website mockup with dropper serum photography and electric blue button',
    accent: '#0755D6',
    widthClass: 'hwm-card--md',
    offsetPx: 20,
    floatDelay: '-1.4s',
  },
  {
    id: 'restaurant',
    title: 'Culinary Craft',
    category: 'Fine Dining · Reservation',
    tag: 'Web Design',
    image: restaurantImg,
    alt: 'Dark espresso modern fine dining restaurant website mockup with chiaroscuro plating photography',
    accent: '#F0440B',
    widthClass: 'hwm-card--xl',
    offsetPx: -6,
    floatDelay: '-2.6s',
  },
  {
    id: 'agency',
    title: 'Forma Collective',
    category: 'Branding Agency · Identity',
    tag: 'Brand Design',
    image: agencyImg,
    alt: 'Bold Swiss creative branding agency website mockup with blue, cyan, orange, and yellow specimen tiles',
    accent: '#0755D6',
    widthClass: 'hwm-card--md',
    offsetPx: 22,
    floatDelay: '-0.8s',
  },
  {
    id: 'ecommerce',
    title: 'Kron Audio',
    category: 'E-Commerce · Hardware',
    tag: 'Digital Product',
    image: ecommerceImg,
    alt: 'Modern industrial audio hardware e-commerce website mockup featuring sculpted headphones and cyan button',
    accent: '#08B9E9',
    widthClass: 'hwm-card--lg',
    offsetPx: 4,
    floatDelay: '-3.1s',
  },
  {
    id: 'saas',
    title: 'Vector OS',
    category: 'SaaS Platform · Analytics',
    tag: 'Software',
    image: saasImg,
    alt: 'Modern SaaS technology website mockup with embedded dark-sidebar analytics spline dashboard',
    accent: '#FFB20A',
    widthClass: 'hwm-card--md',
    offsetPx: 18,
    floatDelay: '-1.9s',
  },
  {
    id: 'architecture',
    title: 'Koma Studio',
    category: 'Architecture · Real Estate',
    tag: 'Web Design',
    image: architectureImg,
    alt: 'Contemporary concrete villa architecture and real estate website mockup with floor plan preview',
    accent: '#FFB20A',
    widthClass: 'hwm-card--xl',
    offsetPx: -4,
    floatDelay: '-3.8s',
  },
  {
    id: 'portfolio',
    title: 'Marco Vera',
    category: 'Creative Portfolio · Archive',
    tag: 'Editorial',
    image: portfolioImg,
    alt: 'Minimalist monochrome photography and art direction portfolio website mockup',
    accent: '#F0440B',
    widthClass: 'hwm-card--md',
    offsetPx: 20,
    floatDelay: '-2.2s',
  },
];

function MarqueeCard({
  card,
  duplicate = false,
}: {
  card: ShowcaseCard;
  duplicate?: boolean;
}) {
  return (
    <article
      className={`hwm-card ${card.widthClass}`}
      aria-hidden={duplicate || undefined}
      style={
        {
          '--hwm-offset': `${card.offsetPx}px`,
          '--hwm-accent': card.accent,
          '--hwm-delay': card.floatDelay,
        } as CSSProperties
      }
    >
      <div className="hwm-float">
        <div className="hwm-frame">
          <div className="hwm-media">
            <img
              src={card.image}
              alt={duplicate ? '' : card.alt}
              className="hwm-img"
              loading="eager"
              draggable={false}
            />
          </div>

          <div className="hwm-meta">
            <div className="hwm-meta-text">
              <span className="hwm-title">{card.title}</span>
              <span className="hwm-category">{card.category}</span>
            </div>

            <span className="hwm-pill">
              <span className="hwm-pill-dot" aria-hidden="true" />
              <span>{card.tag}</span>
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export function HeroWebMarquee() {
  return (
    <div
      className="hwm-root"
      aria-label="Website design showcase gallery — hover to pause and inspect"
    >
      <div className="hwm-viewport">
        <div className="hwm-track">
          {/* Primary loop */}
          <div className="hwm-group">
            {SHOWCASE_CARDS.map((card) => (
              <MarqueeCard key={`a-${card.id}`} card={card} />
            ))}
          </div>

          {/* Seamless duplicate loop for zero-gap infinite horizontal movement */}
          <div className="hwm-group" aria-hidden="true">
            {SHOWCASE_CARDS.map((card) => (
              <MarqueeCard key={`b-${card.id}`} card={card} duplicate />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroWebMarquee;
