export type CreationId =
  | 'fity'
  | 'sellzy'
  | 'ai-video'
  | 'doclyn'
  | 'multivendor-dashboard'
  | 'mental-health';

export interface CreationScreenNote {
  label: string;
  detail: string;
}

export interface CreationProject {
  id: CreationId;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  span: 'wide' | 'narrow';
  /** Subtle art-direction backdrop tint matching each project's palette */
  stageBg: string;
  accent: string;
  palette: Array<{ name: string; hex: string }>;
  overview: string;
  objectives: string[];
  screens: CreationScreenNote[];
  finalNotes: string;
  referenceLabel: string;
}

export const CREATION_PROJECTS: CreationProject[] = [
  {
    id: 'fity',
    index: '01',
    title: 'Fity',
    subtitle: 'Fitness Tracking Mobile App',
    category: 'Mobile App · Health & Fitness',
    span: 'wide',
    stageBg: 'linear-gradient(145deg, #0D151B 0%, #111F26 100%)',
    accent: '#2CE59B',
    palette: [
      { name: 'Obsidian', hex: '#0B1117' },
      { name: 'Pulse Mint', hex: '#2CE59B' },
      { name: 'Slate', hex: '#1B2933' },
      { name: 'Crisp Ink', hex: '#F4F8F6' },
    ],
    overview:
      'A mobile-first fitness companion concept designed to make daily workout tracking feel calm, legible mid-session, and genuinely motivating without visual clutter.',
    objectives: [
      'Surface active workout progress, elapsed time, and heart-rate zones at a single glance.',
      'Reduce friction between logging sets, switching routines, and reviewing weekly streaks.',
      'Build a high-contrast dark interface tailored for gym and outdoor lighting conditions.',
    ],
    screens: [
      {
        label: 'Daily Activity Ring',
        detail: 'Circular progress dial paired with move minutes, active distance, and step cadence bars.',
      },
      {
        label: 'Live Session View',
        detail: 'Oversized timers, real-time pace waveform, and single-thumb pause/next controls.',
      },
      {
        label: 'Weekly Consistency',
        detail: 'Calendar heat strip and goal summary helping users protect momentum naturally.',
      },
    ],
    finalNotes:
      'Concept case study inspired by the project categories on riveup.com/project, reimagined with an original visual identity and interface system for The Rive Up Studio.',
    referenceLabel: 'Concept Case Study',
  },
  {
    id: 'sellzy',
    index: '02',
    title: 'Sellzy',
    subtitle: 'eCommerce Website',
    category: 'Web Design · eCommerce',
    span: 'narrow',
    stageBg: 'linear-gradient(145deg, #F4EFE8 0%, #EAE2D7 100%)',
    accent: '#F0440B',
    palette: [
      { name: 'Warm Ivory', hex: '#FAF7F2' },
      { name: 'Signal Orange', hex: '#F0440B' },
      { name: 'Charcoal', hex: '#141414' },
      { name: 'Sand', hex: '#DDD3C5' },
    ],
    overview:
      'An editorial online storefront concept built for contemporary product drops—balancing bold merchandising hierarchy with a fast, distraction-free path from discovery to checkout.',
    objectives: [
      'Frame featured collections with magazine-grade whitespace and clear pricing contrast.',
      'Keep quick-add actions, variant selectors, and bag feedback effortless on every viewport.',
      'Establish a scalable product-card rhythm adaptable across seasonal campaigns.',
    ],
    screens: [
      {
        label: 'Storefront Hero',
        detail: 'Split editorial layout uniting campaign storytelling with an immediate collection CTA.',
      },
      {
        label: 'Curated Product Grid',
        detail: 'Clean rounded product tiles with subtle finish swatches and clear hierarchy.',
      },
      {
        label: 'Cart & Checkout Flow',
        detail: 'Compact bag drawer keeping totals, delivery estimates, and payment cues transparent.',
      },
    ],
    finalNotes:
      'Concept case study inspired by the project categories on riveup.com/project, designed as an original editorial eCommerce showcase for The Rive Up Studio.',
    referenceLabel: 'Concept Case Study',
  },
  {
    id: 'ai-video',
    index: '03',
    title: 'AI Text to Video',
    subtitle: 'SaaS Website',
    category: 'SaaS · Web Platform',
    span: 'narrow',
    stageBg: 'linear-gradient(145deg, #0D1124 0%, #151C3A 100%)',
    accent: '#08B9E9',
    palette: [
      { name: 'Midnight', hex: '#0D1021' },
      { name: 'Electric Blue', hex: '#0755D6' },
      { name: 'Cyan Pulse', hex: '#08B9E9' },
      { name: 'Soft Ice', hex: '#E9F2FF' },
    ],
    overview:
      'A sleek SaaS marketing and studio workspace concept turning written scripts into structured video scenes—focused on clarity, preview speed, and approachable creative tooling.',
    objectives: [
      'Demystify script-to-scene generation through an intuitive timeline preview right in the hero.',
      'Use crisp visual hierarchy so creators instantly grasp prompt, style, and render steps.',
      'Pair atmospheric dark surfaces with accessible cyan and electric-blue action cues.',
    ],
    screens: [
      {
        label: 'Prompt Composer',
        detail: 'Focused text input with aspect-ratio toggles, tone tags, and instant storyboard trigger.',
      },
      {
        label: 'Scene Timeline',
        detail: 'Modular horizontal frame strip with audio waveform track and duration handles.',
      },
      {
        label: 'Export Preview',
        detail: 'High-contrast monitor frame for reviewing transitions before final rendering.',
      },
    ],
    finalNotes:
      'Concept case study inspired by the project categories on riveup.com/project, crafted with an original UI system and SaaS presentation for The Rive Up Studio.',
    referenceLabel: 'Concept Case Study',
  },
  {
    id: 'doclyn',
    index: '04',
    title: 'Doclyn',
    subtitle: 'Doctor Consultation Mobile App',
    category: 'Mobile App · Healthcare',
    span: 'wide',
    stageBg: 'linear-gradient(145deg, #E8F3F6 0%, #DCEAF1 100%)',
    accent: '#0D9488',
    palette: [
      { name: 'Frost White', hex: '#F4F9FC' },
      { name: 'Clinical Teal', hex: '#0D9488' },
      { name: 'Trust Blue', hex: '#0755D6' },
      { name: 'Ink Slate', hex: '#0F222D' },
    ],
    overview:
      'A reassuring telehealth mobile app concept designed to help patients find specialists, compare available appointment slots, and join video consultations with complete calm and clarity.',
    objectives: [
      'Make specialist search, credentials, and time-slot selection effortless under stress.',
      'Communicate clinical trust through open spacing, calm teal accents, and readable type.',
      'Keep video consultation controls uncluttered and accessible with one hand.',
    ],
    screens: [
      {
        label: 'Specialist Directory',
        detail: 'Clean profile cards displaying specialty, language cues, and next open slot.',
      },
      {
        label: 'Booking Calendar',
        detail: 'Scannable day strip and clear pill-style time selectors reducing booking errors.',
      },
      {
        label: 'Consultation Room',
        detail: 'Focused live call interface with quick mute, camera, and chat note access.',
      },
    ],
    finalNotes:
      'Concept case study inspired by the project categories on riveup.com/project, designed as an original telehealth UI study for The Rive Up Studio.',
    referenceLabel: 'Concept Case Study',
  },
  {
    id: 'multivendor-dashboard',
    index: '05',
    title: 'eCommerce Multivendor Admin Dashboard',
    subtitle: 'Operations & Analytics Console',
    category: 'Web App · Dashboard UI',
    span: 'wide',
    stageBg: 'linear-gradient(145deg, #12141A 0%, #1C2029 100%)',
    accent: '#FFB20A',
    palette: [
      { name: 'Graphite', hex: '#111318' },
      { name: 'Amber Signal', hex: '#FFB20A' },
      { name: 'Cyan Trace', hex: '#08B9E9' },
      { name: 'Panel White', hex: '#F7F8FA' },
    ],
    overview:
      'A centralized marketplace admin console concept bringing vendor approvals, order queues, fulfilment tracking, and multi-channel trend monitoring into one crisp workspace.',
    objectives: [
      'Organize high-density operational data without overwhelming marketplace managers.',
      'Highlight pending seller actions and fulfilment bottlenecks using clear color semantics.',
      'Provide a responsive grid architecture supporting wide monitors and compact laptops.',
    ],
    screens: [
      {
        label: 'Overview Analytics',
        detail: 'Smooth multi-series spline trend graph paired with clean summary module placeholders.',
      },
      {
        label: 'Vendor Management',
        detail: 'Structured seller rows with verification status dots and quick review controls.',
      },
      {
        label: 'Order Fulfilment',
        detail: 'Scannable queue separating active dispatches, pending reviews, and completed orders.',
      },
    ],
    finalNotes:
      'Concept case study inspired by the project categories on riveup.com/project, presented with original dashboard layouts and interface geometry for The Rive Up Studio.',
    referenceLabel: 'Concept Case Study',
  },
  {
    id: 'mental-health',
    index: '06',
    title: 'Mental Health Website',
    subtitle: 'Calm Wellness & Therapy Platform',
    category: 'Web Design · Wellness',
    span: 'narrow',
    stageBg: 'linear-gradient(145deg, #E8EFE9 0%, #DCE6DD 100%)',
    accent: '#2F5D50',
    palette: [
      { name: 'Sage Mist', hex: '#EEF3EF' },
      { name: 'Deep Forest', hex: '#1E352F' },
      { name: 'Soft Clay', hex: '#C97B63' },
      { name: 'Paper White', hex: '#FAFBF9' },
    ],
    overview:
      'A gentle, reassuring wellness website concept crafted to lower anxiety from the very first scroll—pairing warm editorial serif headlines with unhurried spacing and clear care pathways.',
    objectives: [
      'Replace sterile clinical templates with warmth, dignity, and breathable whitespace.',
      'Guide visitors gently toward therapist matching, guided exercises, or confidential inquiry.',
      'Maintain strong typographic contrast and soothing natural palette harmony.',
    ],
    screens: [
      {
        label: 'Welcome Hero',
        detail: 'Softly paced serif headline inviting visitors to explore support at their own rhythm.',
      },
      {
        label: 'Care Pathways',
        detail: 'Gentle pill modules organizing individual therapy, mindfulness notes, and resources.',
      },
      {
        label: 'Session Inquiry',
        detail: 'Calm, minimal step flow prioritizing privacy and reassurance.',
      },
    ],
    finalNotes:
      'Concept case study inspired by the project categories on riveup.com/project, created as an original wellness web design study for The Rive Up Studio.',
    referenceLabel: 'Concept Case Study',
  },
];
