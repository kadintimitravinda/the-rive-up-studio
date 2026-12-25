import heroAccentFlower from '../assets/hero-accent-flower.jpg';
import heroCollageCard from '../assets/hero-collage-card.jpg';
import heroSculpture from '../assets/hero-sculpture.jpg';
import workIdentity from '../assets/work-identity.jpg';
import workPackaging from '../assets/work-packaging.jpg';
import type {
  NavItem,
  ProcessStep,
  ServiceItem,
  StudioMeta,
  StudioPillar,
  WorkProject,
} from '../types/studio';

export const STUDIO_META: StudioMeta = {
  name: 'THE RIVE UP STUDIO',
  shortName: 'Connect More',
  tagline: 'Branding & Graphic Design Studio',
  subline:
    'One creative studio shaping brand identities, packaging, and campaign visuals that work together.',
  location: 'Bengaluru — Worldwide',
  availability: 'Open for Q1–Q2 commissions',
  email: 'mitravindakadinti@gmail.com',
  edition: '2026',
  responseTime: 'Within 48 hours',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'The Studio', href: '#about' },
  { id: 'services', label: 'Expertise', href: '#services' },
  { id: 'work', label: 'Our Creations', href: '#work', badge: 'New' },
  { id: 'process', label: 'Our Approach', href: '#process' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const STUDIO_PILLARS: StudioPillar[] = [
  {
    index: '01',
    title: 'Clear Hierarchy First',
    description:
      'Every decision earns its place through spacing, proportion, and typography before any decorative detail enters the frame.',
    dotColor: '#0755D6',
  },
  {
    index: '02',
    title: 'Color with Restraint',
    description:
      'Electric blue, cyan, orange, and yellow carry impact because they are balanced by deep black and generous off-white space.',
    dotColor: '#08B9E9',
  },
  {
    index: '03',
    title: 'Built from Scratch',
    description:
      'Every identity system starts from a blank sheet—never recycled agency templates or surface-level trends.',
    dotColor: '#F0440B',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'identity',
    index: '01',
    title: 'Brand Identity & Systems',
    subtitle: 'Give them a way to recognise you.',
    description:
      'Start with what makes your business different. We turn that idea into a clear logo, colour palette, typography and visual system people can spot on a shelf or in a feed.',
    deliverables: ['Brand strategy', 'Logo design', 'Typography', 'Visual identity'],
    accentColor: '#08B9E9',
  },
  {
    id: 'art-direction',
    index: '02',
    title: 'Art Direction & Campaign Visuals',
    subtitle: 'Every brand starts with a single scroll.',
    description:
      'We craft focused campaign graphics, posters and social visuals built around what your audience values, keeping every touchpoint aligned and unmistakably yours.',
    deliverables: ['Campaign creative', 'Art direction', 'Social visuals', 'Launch kits'],
    accentColor: '#FFB20A',
  },
  {
    id: 'packaging',
    index: '03',
    title: 'Packaging & Print Design',
    subtitle: 'Make every physical moment feel considered.',
    description:
      'From cartons and labels to stationery and lookbooks, we pair thoughtful layout with tactile materials and cleanly prepared print files ready for production.',
    deliverables: ['Packaging design', 'Label systems', 'Stationery', 'Print handover'],
    accentColor: '#F0440B',
  },
  {
    id: 'digital',
    index: '04',
    title: 'Digital Brand Touchpoints',
    subtitle: 'Turn curiosity into a lasting visit.',
    description:
      'We organize your web visuals, landing graphics and reusable digital templates under one coherent system so your brand stays consistent everywhere people land.',
    deliverables: ['UI visual systems', 'Digital templates', 'Launch graphics', 'Brand guidelines'],
    accentColor: '#FFFFFF',
  },
];

export const WORK_PROJECTS: WorkProject[] = [
  {
    id: 'vessel-packaging-study',
    title: 'Acrylic & Glass Study',
    typeLabel: 'Concept Study',
    year: '2026',
    category: 'Packaging',
    summary:
      'Packaging direction exploring frosted glass forms, rigid blue cartons, and layered orange and yellow display plinths.',
    image: workPackaging,
    alt: 'Frosted glass bottle and glossy electric-blue packaging boxes balanced on stacked orange and golden-yellow acrylic plinths against a cyan backdrop',
    accentColor: '#F0440B',
    layout: 'featured',
  },
  {
    id: 'kinetic-form-study',
    title: 'Kinetic Form System',
    typeLabel: 'Concept Study',
    year: '2026',
    category: '3D Art',
    summary:
      'Visual exploration pairing cyan and electric blue forms with folded yellow geometry to test depth and balance.',
    image: workIdentity,
    alt: 'Glossy cyan and electric blue 3D arches with a mirror-chrome sphere and folded golden-yellow ribbon against a black backdrop',
    accentColor: '#0755D6',
    layout: 'wide',
  },
  {
    id: 'halftone-collage-study',
    title: 'Halftone Collage Series',
    typeLabel: 'Studio Exploration',
    year: '2025',
    category: 'Editorial',
    summary:
      'Poster composition study combining torn halftone paper textures, simple geometry, and bold colour blocks.',
    image: heroCollageCard,
    alt: 'Editorial mixed-media collage with chrome star, glossy sphere, sculptural hand reaching toward a glass orb, and halftone textures',
    accentColor: '#08B9E9',
    layout: 'narrow',
  },
  {
    id: 'torus-material-study',
    title: 'Chroma Knot Study',
    typeLabel: 'Studio Exploration',
    year: '2025',
    category: '3D Art',
    summary:
      'Surface study comparing chrome reflections, matte textures, and translucent ribbon forms in one frame.',
    image: heroSculpture,
    alt: 'Floating 3D liquid chrome torus knot wrapped in translucent iridescent ribbon with inflatable sphere and cobalt glass orb',
    accentColor: '#080808',
    layout: 'narrow',
  },
  {
    id: 'lacquer-mascot-study',
    title: 'Enamel Daisy Mark',
    typeLabel: 'Concept Study',
    year: '2026',
    category: 'Branding',
    summary:
      'Playful secondary mark direction testing electric blue and orange enamel finishes for campaign applications.',
    image: heroAccentFlower,
    alt: 'Melting chrome smiley daisy sculpture with cobalt-blue and orange lacquered petals',
    accentColor: '#FFB20A',
    layout: 'wide',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    phase: 'DISCOVER',
    tagline: 'Understand the vision',
    title: "Let's start with your idea",
    description:
      'We learn about your goals, understand your requirements and explore what makes your project unique.',
    duration: 'Step 01',
    output: 'A CLEAR PROJECT BRIEF',
  },
  {
    index: '02',
    phase: 'DEFINE',
    tagline: 'Plan the direction',
    title: 'Set the creative direction',
    description:
      'We shape the concept, define the project scope and plan the right design and technology approach.',
    duration: 'Step 02',
    output: 'A SHARED PROJECT PLAN',
  },
  {
    index: '03',
    phase: 'CREATE',
    tagline: 'Design and develop',
    title: 'Turn ideas into reality',
    description:
      'From visual identities and websites to applications and software, we design, build and refine every detail.',
    duration: 'Step 03',
    output: 'DESIGN & DEVELOPMENT',
  },
  {
    index: '04',
    phase: 'DELIVER',
    tagline: 'Launch with confidence',
    title: 'Ready for the world',
    description:
      'We finalize the details, deliver the completed work and make sure everything is ready to use.',
    duration: 'Step 04',
    output: 'FINAL DELIVERY & HANDOVER',
  },
];
