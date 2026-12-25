import agencyImg from '../assets/marquee/agency.jpg';
import architectureImg from '../assets/marquee/architecture.jpg';
import ecommerceImg from '../assets/marquee/ecommerce.jpg';
import restaurantImg from '../assets/marquee/restaurant.jpg';
import saasImg from '../assets/marquee/saas.jpg';
import brandImg from '../assets/showcase/brand.jpg';
import digitalImg from '../assets/showcase/digital.jpg';
import softwareImg from '../assets/showcase/software.jpg';
import workIdentityImg from '../assets/work-identity.jpg';
import workPackagingImg from '../assets/work-packaging.jpg';
import type { CreationId } from './creationsData';

export interface CanvasProject {
  id: string;
  index: string;
  title: string;
  category: string;
  group:
    | 'Brand Identity'
    | 'Web Design & Development'
    | 'Digital Products & UI/UX'
    | 'Software Solutions';
  summary: string;
  accent: string;
  tone: 'light' | 'dark';
  /** High-res studio image OR live interactive mockup id */
  image?: string;
  imageZoom?: number;
  mockupId?: CreationId;
  stageBg?: string;
  alt: string;
  /** Artistic irregular canvas placement inside 2200x1480 logical world */
  x: number;
  y: number;
  w: number;
  h: number;
  tilt: number;
}

export const CANVAS_WORLD = {
  width: 2220,
  height: 1500,
};

export const CANVAS_PROJECTS: CanvasProject[] = [
  /* Row / Band 1 (Top irregular scatter) */
  {
    id: 'p-01-logo',
    index: '01',
    title: 'Logo Design',
    category: 'Brand Identity',
    group: 'Brand Identity',
    summary:
      'Custom geometric wordmarks, grid construction studies and scalable identity symbols crafted for immediate recognition.',
    accent: '#0755D6',
    tone: 'light',
    image: workIdentityImg,
    alt: 'Editorial logo system and brand identity presentation board',
    x: 100,
    y: 90,
    w: 440,
    h: 300,
    tilt: -1.4,
  },
  {
    id: 'p-06-landing',
    index: '06',
    title: 'Landing Page Design',
    category: 'Web Design & Development',
    group: 'Web Design & Development',
    summary:
      'High-impact editorial landing page pairing moody espresso photography with clear storytelling and conversion cues.',
    accent: '#F0440B',
    tone: 'dark',
    image: restaurantImg,
    imageZoom: 1.24,
    alt: 'Dark fine dining restaurant landing page mockup inside rounded browser window',
    x: 620,
    y: 50,
    w: 480,
    h: 318,
    tilt: 1.1,
  },
  {
    id: 'p-03-packaging',
    index: '03',
    title: 'Packaging Design',
    category: 'Brand Identity',
    group: 'Brand Identity',
    summary:
      'Tactile boxes, bottles and structural dielines designed to command attention on shelves and in unboxing photography.',
    accent: '#FFB20A',
    tone: 'light',
    image: workPackagingImg,
    alt: 'Luxury tactile brand packaging design presentation',
    x: 1180,
    y: 110,
    w: 430,
    h: 296,
    tilt: -0.9,
  },
  {
    id: 'p-11-business',
    index: '11',
    title: 'Business Management Platform',
    category: 'Software Solutions',
    group: 'Software Solutions',
    summary:
      'Unified executive workspace combining team operations, deployment telemetry and crisp real-time reporting.',
    accent: '#0755D6',
    tone: 'light',
    image: saasImg,
    imageZoom: 1.24,
    alt: 'Vector OS business management platform website and dashboard mockup',
    x: 1680,
    y: 70,
    w: 450,
    h: 302,
    tilt: 1.5,
  },

  /* Row / Band 2 (Center focal cluster — opens right around here!) */
  {
    id: 'p-08-dashboard',
    index: '08',
    title: 'Dashboard Design',
    category: 'Digital Products & UI/UX',
    group: 'Digital Products & UI/UX',
    summary:
      'Dark-mode multi-vendor analytics console balancing dense operational tables with calm spline visualizations.',
    accent: '#08B9E9',
    tone: 'dark',
    mockupId: 'multivendor-dashboard',
    stageBg: 'linear-gradient(145deg, #10131A 0%, #1B202B 100%)',
    alt: 'Dark-mode analytics dashboard UI mockup with spline chart and vendor table',
    x: 160,
    y: 470,
    w: 460,
    h: 320,
    tilt: 1.2,
  },
  {
    id: 'p-02-brand',
    index: '02',
    title: 'Complete Brand Identity',
    category: 'Brand Identity',
    group: 'Brand Identity',
    summary:
      'Cohesive visual system uniting typography, color architecture, stationery, print lookbooks and product campaigns.',
    accent: '#0755D6',
    tone: 'light',
    image: brandImg,
    alt: 'Complete brand identity showcase with perfume bottle, lookbook, stationery, and color swatches',
    x: 690,
    y: 430,
    w: 500,
    h: 344,
    tilt: -0.6,
  },
  {
    id: 'p-04-agency',
    index: '04',
    title: 'Creative Agency Website',
    category: 'Web Design & Development',
    group: 'Web Design & Development',
    summary:
      'Expressive Swiss-grid studio website highlighting graphic systems, case studies and bold editorial typography.',
    accent: '#F0440B',
    tone: 'light',
    image: agencyImg,
    imageZoom: 1.24,
    alt: 'Forma Collective creative agency website mockup with brand color specimen tiles',
    x: 1265,
    y: 460,
    w: 470,
    h: 322,
    tilt: 0.9,
  },
  {
    id: 'p-07-mobile',
    index: '07',
    title: 'Mobile App UI Design',
    category: 'Digital Products & UI/UX',
    group: 'Digital Products & UI/UX',
    summary:
      'Thoughtful iOS and Android interface systems built for clarity, tactile feedback and effortless daily navigation.',
    accent: '#F0440B',
    tone: 'light',
    image: digitalImg,
    alt: 'Dual titanium smartphones presenting polished mobile app UI screens',
    x: 1790,
    y: 455,
    w: 390,
    h: 298,
    tilt: -1.3,
  },

  /* Row / Band 3 (Bottom irregular scatter) */
  {
    id: 'p-05-ecommerce',
    index: '05',
    title: 'E-commerce Website',
    category: 'Web Design & Development',
    group: 'Web Design & Development',
    summary:
      'Modern storefront experience spotlighting hardware craftsmanship, swatch selection and frictionless checkout.',
    accent: '#08B9E9',
    tone: 'light',
    image: ecommerceImg,
    imageZoom: 1.24,
    alt: 'Kron Audio hardware e-commerce website mockup with sculpted headphones',
    x: 110,
    y: 890,
    w: 460,
    h: 312,
    tilt: -1.0,
  },
  {
    id: 'p-09-product',
    index: '09',
    title: 'Digital Product Design',
    category: 'Digital Products & UI/UX',
    group: 'Digital Products & UI/UX',
    summary:
      'End-to-end fitness tracking product concept pairing activity rings, live timers and high-contrast ergonomics.',
    accent: '#2CE59B',
    tone: 'dark',
    mockupId: 'fity',
    stageBg: 'linear-gradient(145deg, #0B1218 0%, #101F27 100%)',
    alt: 'Dual dark smartphones displaying Fity fitness tracking product UI',
    x: 645,
    y: 855,
    w: 490,
    h: 340,
    tilt: 1.2,
  },
  {
    id: 'p-10-software',
    index: '10',
    title: 'Custom Software Dashboard',
    category: 'Software Solutions',
    group: 'Software Solutions',
    summary:
      'Tailored operational interface built around real workflows, clear data hierarchy and responsive monitoring.',
    accent: '#FFB20A',
    tone: 'light',
    image: softwareImg,
    alt: 'Studio monitor displaying custom software analytics dashboard UI',
    x: 1210,
    y: 875,
    w: 470,
    h: 320,
    tilt: -0.8,
  },
  {
    id: 'p-12-webapp',
    index: '12',
    title: 'Web Application Design',
    category: 'Software Solutions',
    group: 'Software Solutions',
    summary:
      'Architectural showcase and client inquiry web application crafted with hairline grids and calm spatial pacing.',
    accent: '#FFB20A',
    tone: 'light',
    image: architectureImg,
    imageZoom: 1.24,
    alt: 'Koma Studio architectural web application mockup',
    x: 1735,
    y: 845,
    w: 430,
    h: 300,
    tilt: 1.1,
  },
];
