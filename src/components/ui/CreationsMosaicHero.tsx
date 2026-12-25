import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { useRef, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';
import agencyImg from '../../assets/marquee/agency.jpg';
import architectureImg from '../../assets/marquee/architecture.jpg';
import ecommerceImg from '../../assets/marquee/ecommerce.jpg';
import fashionImg from '../../assets/marquee/fashion.jpg';
import portfolioImg from '../../assets/marquee/portfolio.jpg';
import restaurantImg from '../../assets/marquee/restaurant.jpg';
import saasImg from '../../assets/marquee/saas.jpg';
import skincareImg from '../../assets/marquee/skincare.jpg';
import brandImg from '../../assets/showcase/brand.jpg';
import digitalImg from '../../assets/showcase/digital.jpg';
import softwareImg from '../../assets/showcase/software.jpg';
import webImg from '../../assets/showcase/web.jpg';
import './CreationsMosaicHero.css';

interface MosaicTile {
  id: string;
  src: string;
  alt: string;
  tag: string;
  accent: string;
  /** Subtle extra zoom to crop outer margin on browser-mockup renders */
  zoom?: number;
  aspect?: string;
}

const COL_ONE: MosaicTile[] = [
  {
    id: 'm-brand',
    src: brandImg,
    alt: 'Luxury brand identity packaging and Pantone swatch showcase',
    tag: 'Brand Identity',
    accent: '#0755D6',
    aspect: '4 / 3',
  },
  {
    id: 'm-fashion',
    src: fashionImg,
    alt: 'Atelier Solis luxury fashion editorial website mockup',
    tag: 'Web Design',
    accent: '#080808',
    zoom: 1.24,
    aspect: '16 / 10.6',
  },
  {
    id: 'm-ecommerce',
    src: ecommerceImg,
    alt: 'Kron Audio hardware e-commerce storefront mockup',
    tag: 'eCommerce',
    accent: '#08B9E9',
    zoom: 1.24,
    aspect: '16 / 10.4',
  },
  {
    id: 'm-arch',
    src: architectureImg,
    alt: 'Koma Studio concrete architecture website mockup',
    tag: 'Editorial Web',
    accent: '#FFB20A',
    zoom: 1.24,
    aspect: '16 / 10.8',
  },
];

const COL_TWO: MosaicTile[] = [
  {
    id: 'm-digital',
    src: digitalImg,
    alt: 'Dual titanium smartphones showing modern mobile app interface',
    tag: 'Digital Product',
    accent: '#F0440B',
    aspect: '4 / 3',
  },
  {
    id: 'm-restaurant',
    src: restaurantImg,
    alt: 'Culinary Craft dark espresso fine dining website mockup',
    tag: 'Web Design',
    accent: '#F0440B',
    zoom: 1.24,
    aspect: '16 / 10.5',
  },
  {
    id: 'm-saas',
    src: saasImg,
    alt: 'Vector OS SaaS analytics platform website mockup',
    tag: 'SaaS UI',
    accent: '#0755D6',
    zoom: 1.24,
    aspect: '16 / 10.5',
  },
  {
    id: 'm-skincare',
    src: skincareImg,
    alt: 'Quiet Radiance botanical skincare website mockup',
    tag: 'Brand & Web',
    accent: '#0755D6',
    zoom: 1.24,
    aspect: '16 / 10.5',
  },
];

const COL_THREE: MosaicTile[] = [
  {
    id: 'm-web',
    src: webImg,
    alt: 'Swiss-grid editorial website displayed on aluminum laptop and studio monitor',
    tag: 'Web Systems',
    accent: '#08B9E9',
    aspect: '4 / 3',
  },
  {
    id: 'm-software',
    src: softwareImg,
    alt: 'Custom software dashboard displayed on studio monitor',
    tag: 'Software UI',
    accent: '#FFB20A',
    aspect: '4 / 3',
  },
  {
    id: 'm-agency',
    src: agencyImg,
    alt: 'Forma Collective creative agency branding website mockup',
    tag: 'Brand Design',
    accent: '#0755D6',
    zoom: 1.24,
    aspect: '16 / 10.6',
  },
  {
    id: 'm-portfolio',
    src: portfolioImg,
    alt: 'Marco Vera monochrome editorial photography portfolio mockup',
    tag: 'Portfolio',
    accent: '#F0440B',
    zoom: 1.24,
    aspect: '16 / 10.5',
  },
];

function MosaicColumn({
  tiles,
  direction,
  duration,
  className,
}: {
  tiles: MosaicTile[];
  direction: 'up' | 'down';
  duration: string;
  className: string;
}) {
  return (
    <div className={`cmh-col ${className}`}>
      <div
        className={`cmh-track cmh-track--${direction}`}
        style={{ animationDuration: duration }}
      >
        {[0, 1].map((dup) => (
          <div
            key={dup}
            className="cmh-group"
            aria-hidden={dup === 1 ? true : undefined}
          >
            {tiles.map((tile) => (
              <figure
                key={`${dup}-${tile.id}`}
                className="cmh-tile"
                style={{ aspectRatio: tile.aspect ?? '16 / 10.5' }}
              >
                <img
                  src={tile.src}
                  alt={dup === 1 ? '' : tile.alt}
                  className="cmh-tile-img"
                  style={
                    tile.zoom
                      ? ({ '--cmh-zoom': tile.zoom } as CSSProperties)
                      : undefined
                  }
                  loading="eager"
                  draggable={false}
                />
                <figcaption className="cmh-tile-tag">
                  <span
                    className="cmh-tile-dot"
                    style={{ backgroundColor: tile.accent }}
                  />
                  <span>{tile.tag}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function CreationsMosaicHero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion() ?? false;

  // Smooth Hero 51-inspired 3D camera parallax following the cursor
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const sx = useSpring(rawX, { stiffness: 65, damping: 20, mass: 0.6 });
  const sy = useSpring(rawY, { stiffness: 65, damping: 20, mass: 0.6 });

  const rotY = useTransform(sx, [-1, 1], [-17, -9]);
  const rotX = useTransform(sy, [-1, 1], [8, 2]);
  const shiftX = useTransform(sx, [-1, 1], [-10, 10]);

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType === 'touch') return;
    const node = stageRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    rawX.set(Math.max(-1, Math.min(1, nx)));
    rawY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      ref={stageRef}
      className="cmh-stage"
      aria-label="Animated mosaic of branding, web design, digital product, and software showcases"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="cmh-viewport">
        <motion.div
          className="cmh-plane"
          style={
            reduced
              ? undefined
              : {
                  rotateY: rotY,
                  rotateX: rotX,
                  rotateZ: -4,
                  x: shiftX,
                }
          }
        >
          <MosaicColumn
            tiles={COL_ONE}
            direction="up"
            duration="34s"
            className="cmh-col--1"
          />
          <MosaicColumn
            tiles={COL_TWO}
            direction="down"
            duration="40s"
            className="cmh-col--2"
          />
          <MosaicColumn
            tiles={COL_THREE}
            direction="up"
            duration="31s"
            className="cmh-col--3"
          />
        </motion.div>
      </div>
    </div>
  );
}

export default CreationsMosaicHero;
