export interface ExteriorFinish {
  name: string;
  swatch: string;
}

export interface Vehicle {
  id: string;
  name: string;
  category: 'Hyper EV' | 'Performance SUV' | 'Grand Tourer';
  dailyRate: number;
  horsepower: number;
  zeroToSixty: string;
  rangeMiles: number;
  topSpeedMph: number;
  drivetrain: string;
  availabilityNote: string;
  image: string;
  description: string;
  finishes: ExteriorFinish[];
  highlights: string[];
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  turnaround: string;
  guarantee: string;
  deliverables: string[];
}

export const HERO_IMAGE = '/src/assets/images/xenos_hero_hypercar_1797188431661.jpg';

export const CONTACT_INFO = {
  brandName: 'XENOS',
  xHandle: '@xenos_motors',
  xUrl: 'https://x.com/xenos_motors',
  email: 'concierge@xenos.auto',
  phone: '+1 (310) 890-4420',
  locations: 'Los Angeles · Zurich · Dubai',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'maintenance',
    index: '01.',
    title: 'Expert Maintenance and Repairs',
    shortDescription:
      'Comprehensive care for your vehicle from high-voltage diagnostics to precision chassis calibration, handled by master technicians.',
    fullDescription:
      'Every XENOS vehicle is backed by telemetry-driven diagnostics, thermal battery conditioning, and track-calibrated suspension geometry. Our climate-controlled bays deliver factory-spec precision with transparent digital inspection logs.',
    turnaround: '24-Hour Priority Bay',
    guarantee: '36-Month OEM Workmanship',
    deliverables: [
      'High-voltage battery & inverter thermal health analysis',
      'Carbon-ceramic brake resurfacing & fluid telemetry',
      'Laser-aligned active aerodynamics & adaptive damper setup',
      'Enclosed climate-controlled pickup and return transport',
    ],
  },
  {
    id: 'concierge',
    index: '02.',
    title: 'Customer-Centric Approach',
    shortDescription:
      'Transparent pricing, real-time concierge updates, and tailored handover services designed around your schedule.',
    fullDescription:
      'Whether acquiring a bespoke build or booking a multi-day grand tourer, you work directly with a dedicated XENOS specialist. Expect flat-rate agreements, private runway or residence delivery, and round-the-clock roadside concierge.',
    turnaround: 'Direct Specialist Access',
    guarantee: 'Zero Hidden Fees',
    deliverables: [
      'Door-to-door enclosed delivery within 4 hours in metro zones',
      'Flexible daily, weekend, and monthly fleet allocations',
      'Direct X and email concierge channel with instant response',
      'Custom driver orientation and telemetry cockpit setup',
    ],
  },
  {
    id: 'parts',
    index: '03.',
    title: 'Quality Parts and Top Products',
    shortDescription:
      'We install exclusively certified forged carbon components and OEM-grade assemblies so your machine performs at its peak.',
    fullDescription:
      'Compromise is never an option at speed. Our atelier stocks serialized forged-carbon aero elements, forged magnesium wheels, and ultra-low-resistance EV powertrain components sourced directly from Tier-1 motorsport suppliers.',
    turnaround: 'Serialized OEM Stock',
    guarantee: 'Track-Certified Integrity',
    deliverables: [
      'Autoclave-cured pre-preg forged carbon fiber bodywork',
      'Bespoke forged monoblock alloy and magnesium wheel sets',
      'Self-healing satin obsidian paint protection film (PPF)',
      'Factory-matched ceramic interior & Alcantara preservation',
    ],
  },
];

export const VEHICLES: Vehicle[] = [
  {
    id: 'apex-gt',
    name: '2026 Xenos Apex GT',
    category: 'Hyper EV',
    dailyRate: 489,
    horsepower: 1020,
    zeroToSixty: '1.9 s',
    rangeMiles: 410,
    topSpeedMph: 212,
    drivetrain: 'Tri-Motor Torque Vectoring AWD',
    availabilityNote: '15% Weekly Rate',
    image: '/src/assets/images/xenos_car_apex_gt_1797188432003.jpg',
    description:
      'Built around a monocoque carbon tub, the Apex GT pairs razor-sharp active aerodynamics with instant tri-motor acceleration and silent long-distance composure.',
    finishes: [
      {name: 'Matte Obsidian', swatch: '#141619'},
      {name: 'Forged Carbon', swatch: '#2D3138'},
      {name: 'Titanium Frost', swatch: '#8F96A3'},
    ],
    highlights: [
      'Full carbon-ceramic braking system',
      'Active rear diffuser & adaptive ride height',
      '400 kW ultra-rapid DC charging architecture',
      'Comprehensive track-day & concierge coverage',
    ],
  },
  {
    id: 'aether-suv',
    name: '2026 Xenos Aether Coupe',
    category: 'Performance SUV',
    dailyRate: 369,
    horsepower: 760,
    zeroToSixty: '2.8 s',
    rangeMiles: 380,
    topSpeedMph: 174,
    drivetrain: 'Dual-Motor All-Wheel Drive',
    availabilityNote: '20% Weekend Offer',
    image: '/src/assets/images/xenos_car_aether_suv_1797188432229.jpg',
    description:
      'Commanding executive proportions meet hypercar response. The Aether Coupe seats four adults in acoustic-glass serenity while delivering relentless all-weather grip.',
    finishes: [
      {name: 'Gunmetal Slate', swatch: '#59606B'},
      {name: 'Satin Obsidian', swatch: '#181A1F'},
      {name: 'Brushed Silver', swatch: '#A6ACB5'},
    ],
    highlights: [
      'Dual-chamber air suspension with rear-axle steering',
      'Electrochromic panoramic glass roof',
      '22-speaker spatial acoustic cabin system',
      'Complimentary airport tarmac pickup available',
    ],
  },
  {
    id: 'vortex-rs',
    name: '2026 Xenos Vortex RS',
    category: 'Grand Tourer',
    dailyRate: 549,
    horsepower: 940,
    zeroToSixty: '2.1 s',
    rangeMiles: 395,
    topSpeedMph: 205,
    drivetrain: 'Dual-Motor Rear-Biased AWD',
    availabilityNote: '10% Concierge Rate',
    image: '/src/assets/images/xenos_car_vortex_rs_1797188433581.jpg',
    description:
      'Engineered for sweeping coastal highways and effortless grand touring, the Vortex RS sculpts airflow across satin carbon haunches with unmistakable nocturnal presence.',
    finishes: [
      {name: 'Satin Carbon', swatch: '#1C1E22'},
      {name: 'Midnight Onyx', swatch: '#0B0C0E'},
      {name: 'Tungsten Grey', swatch: '#6E747E'},
    ],
    highlights: [
      'Sculpted side-intake cooling channels',
      'Forged 21-inch directional alloy wheels',
      'Hand-stitched obsidian Nappa & Alcantara cockpit',
      '24/7 XENOS dedicated route concierge',
    ],
  },
];
