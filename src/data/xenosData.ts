export interface ExteriorFinish {
  name: string;
  swatch: string;
}

export interface Vehicle {
  id: string;
  name: string;
  year: number;
  category: 'Luxury SUV' | 'Electric SUV' | 'Full-Size SUV' | 'Hybrid Truck' | 'Performance Truck';
  filterGroup: 'SUV & EV' | 'Trucks & Utility';
  dailyRate: number;
  purchaseHeadline: string;
  purchaseTerms: string;
  powertrain: string;
  output: string;
  drivetrain: string;
  seating: string;
  image: string;
  isStudioWhite?: boolean;
  shortDescription: string;
  fullDescription: string;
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

export type InquiryMode = 'rent' | 'buy' | 'repair';

export const HERO_FEATURED_IMAGE = '/images/bmw-x3.png';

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
    id: 'repair',
    index: '01.',
    title: 'Car Repair & Diagnostics',
    shortDescription:
      'Complete mechanical, electrical, and hybrid powertrain repair performed by factory-certified technicians.',
    fullDescription:
      'From check-engine diagnostics and brake overhauls to turbocharger and high-voltage battery servicing, our workshop restores factory tolerances with transparent upfront estimates.',
    turnaround: 'Same-Day Diagnostics',
    guarantee: '24-Month Parts & Labor',
    deliverables: [
      'Full OBD-II & high-voltage hybrid/EV fault scanning',
      'Brake rotor, caliper, and suspension alignment repair',
      'Engine cooling, transmission, and drivetrain servicing',
      'Digital inspection report with photo verification',
    ],
  },
  {
    id: 'maintenance',
    index: '02.',
    title: 'Scheduled Maintenance & Care',
    shortDescription:
      'Routine oil, fluid, tire, and multi-point safety maintenance scheduled around your calendar.',
    fullDescription:
      'Protect long-term reliability and resale value with manufacturer-interval maintenance. Book your drop-off or metro pickup slot in seconds and track service progress directly.',
    turnaround: '2-Hour Express Bay',
    guarantee: 'OEM Interval Certified',
    deliverables: [
      'Synthetic oil, filter, and powertrain fluid exchange',
      'Tire rotation, balancing, and tread-depth calibration',
      'Battery load testing and climate system sanitization',
      'Complimentary exterior wash and cabin detail',
    ],
  },
  {
    id: 'parts',
    index: '03.',
    title: 'Genuine OEM Parts & Protection',
    shortDescription:
      'Authorized factory replacement parts, glass protection, and detailing backed by manufacturer warranty.',
    fullDescription:
      'We install exclusively serialized OEM assemblies, factory-grade filters, and self-healing paint protection film so every luxury SUV, EV, and truck performs as engineered.',
    turnaround: 'OEM In-Stock Dispatch',
    guarantee: 'Factory Warranty Preserved',
    deliverables: [
      'Genuine BMW, Toyota, and Ford OEM replacement parts',
      'Ceramic coating and self-healing paint protection film',
      'OEM windshield calibration and ADAS sensor alignment',
      'Seasonal tire storage and wheel refurbishment',
    ],
  },
];

export const VEHICLES: Vehicle[] = [
  {
    id: 'bmw-x3',
    name: '2026 BMW X3 30 xDrive',
    year: 2026,
    category: 'Luxury SUV',
    filterGroup: 'SUV & EV',
    dailyRate: 229,
    purchaseHeadline: 'Lease $549/mo · 39 mos',
    purchaseTerms: '$5,299 due at signing · Up to $1,000 loyalty credit available',
    powertrain: '2.0L TwinPower Turbo',
    output: '255 hp',
    drivetrain: 'xDrive AWD',
    seating: '5 Seats',
    image: '/images/bmw-x3.png',
    isStudioWhite: false,
    shortDescription:
      'Sculpted luxury crossover blending twin-scroll turbo agility, illuminated grille presence, and standard xDrive all-wheel confidence.',
    fullDescription:
      'The 2026 BMW X3 30 xDrive delivers balanced executive poise for city boulevards and alpine passes alike. Equipped with intelligent xDrive AWD, curved panoramic cockpit displays, and adaptive suspension.',
    finishes: [
      {name: 'Arctic Race Blue', swatch: '#284C66'},
      {name: 'Black Sapphire', swatch: '#14161A'},
      {name: 'Mineral White', swatch: '#E5E7EB'},
    ],
    highlights: [
      'Standard xDrive all-wheel drive traction control',
      'Illuminated geometric kidney grille & LED headlamps',
      'Curved dual-screen iDrive cockpit with wireless CarPlay',
      'Available for daily rental or 39-month lease inquiry',
    ],
  },
  {
    id: 'toyota-urban-cruiser',
    name: '2026 Toyota Urban Cruiser',
    year: 2026,
    category: 'Electric SUV',
    filterGroup: 'SUV & EV',
    dailyRate: 189,
    purchaseHeadline: 'OTR Price B$70,577',
    purchaseTerms: '128 kW Lithium-Ion Battery · 7 SRS Airbags · Toyota Safety Sense',
    powertrain: '128 kW Lithium-Ion EV',
    output: '174 hp',
    drivetrain: 'Electric Drive',
    seating: '5 Seats',
    image: '/images/toyota-urban-cruiser.png',
    isStudioWhite: false,
    shortDescription:
      'All-electric compact SUV engineered with a 128 kW lithium-ion battery, 7 SRS airbags, and Toyota Safety Sense for effortless journeys.',
    fullDescription:
      'Designed for smarter modern mobility, the 2026 Toyota Urban Cruiser pairs crisp LED lighting and clean architectural styling with silent electric torque and seven-airbag safety protection.',
    finishes: [
      {name: 'Platinum Pearl White', swatch: '#F1F5F9'},
      {name: 'Obsidian Roof Contrast', swatch: '#1F2937'},
      {name: 'Steel Silver', swatch: '#9CA3AF'},
    ],
    highlights: [
      '128 kW high-efficiency lithium-ion battery architecture',
      '7 SRS airbags and full Toyota Safety Sense suite',
      'Zero-emission silent cabin with fast DC charging',
      'Available for daily rental or direct purchase inquiry',
    ],
  },
  {
    id: 'ford-explorer',
    name: '2026 Ford Explorer',
    year: 2026,
    category: 'Full-Size SUV',
    filterGroup: 'SUV & EV',
    dailyRate: 209,
    purchaseHeadline: '1.9% APR for 60 mos',
    purchaseTerms: 'Ford Credit Financing + $1,500 Final Days Bonus Cash',
    powertrain: '2.3L EcoBoost I-4',
    output: '300 hp',
    drivetrain: 'Intelligent 4WD',
    seating: '7 Seats',
    image: '/images/ford-explorer.png',
    isStudioWhite: true,
    shortDescription:
      'Three-row executive SUV offering 300 hp EcoBoost performance, commanding highway stability, and generous seven-passenger touring comfort.',
    fullDescription:
      'Built for family expeditions and executive group travel, the 2026 Ford Explorer combines bold blacked-out presence with three spacious seating rows and refined 10-speed automatic composure.',
    finishes: [
      {name: 'Agate Black', swatch: '#111317'},
      {name: 'Carbonized Gray', swatch: '#4B5563'},
      {name: 'Star White', swatch: '#E5E7EB'},
    ],
    highlights: [
      '300 hp turbocharged EcoBoost powertrain with 10-speed auto',
      'Spacious 3-row cabin with power-folding cargo flexibility',
      'Co-Pilot360 Assist+ adaptive highway driver support',
      'Available for weekend rental or 1.9% APR purchase inquiry',
    ],
  },
  {
    id: 'ford-maverick',
    name: '2026 Ford Maverick XLT HEV',
    year: 2026,
    category: 'Hybrid Truck',
    filterGroup: 'Trucks & Utility',
    dailyRate: 149,
    purchaseHeadline: 'Lease $399/mo · 36 mos',
    purchaseTerms: '$1,398 cash due at signing · Security deposit waived',
    powertrain: '2.5L Full Hybrid',
    output: '191 hp',
    drivetrain: 'HEV FWD / AWD',
    seating: '5 Seats',
    image: '/images/ford-maverick.png',
    isStudioWhite: true,
    shortDescription:
      'Compact full-hybrid pickup blending effortless urban maneuverability, 191 hp electrified efficiency, and a versatile cargo bed.',
    fullDescription:
      'The 2026 Ford Maverick XLT HEV redefines everyday utility with hybrid fuel economy, agile city parking proportions, and a multi-position FLEXBED built for gear or city errands.',
    finishes: [
      {name: 'Azure Gray Metallic', swatch: '#4F6C86'},
      {name: 'Shadow Black', swatch: '#181A1F'},
      {name: 'Oxford White', swatch: '#E2E8F0'},
    ],
    highlights: [
      '2.5L full hybrid powertrain for standout city efficiency',
      'Multi-position FLEXBED tailgate with tie-down slots',
      'XLT black alloy wheels and durable five-seat cabin',
      'Available for daily rental or $399/mo lease inquiry',
    ],
  },
  {
    id: 'ford-f150',
    name: '2026 Ford F-150 XLT',
    year: 2026,
    category: 'Performance Truck',
    filterGroup: 'Trucks & Utility',
    dailyRate: 219,
    purchaseHeadline: '1.9% APR for 60 mos',
    purchaseTerms: 'Ford Credit Financing + $1,500 Bonus + $1,500 Final Days Cash',
    powertrain: '3.5L EcoBoost V6',
    output: '400 hp',
    drivetrain: '4x4 Shift-on-Fly',
    seating: '5 Seats',
    image: '/images/ford-f150.png',
    isStudioWhite: true,
    shortDescription:
      'Full-size flagship pickup delivering 400 hp twin-turbo V6 capability, dark appearance styling, and Pro Power utility for work or travel.',
    fullDescription:
      'With military-grade aluminum-alloy bodywork and 400 hp of twin-turbocharged V6 authority, the 2026 Ford F-150 XLT handles demanding hauls and cross-country luxury cruising alike.',
    finishes: [
      {name: 'Agate Black Metallic', swatch: '#0F1115'},
      {name: 'Antimatter Blue', swatch: '#1E293B'},
      {name: 'Iconic Silver', swatch: '#94A3B8'},
    ],
    highlights: [
      '400 hp 3.5L EcoBoost V6 with heavy-duty towing capability',
      'Black Appearance Package grille and dark alloy wheels',
      '12-inch SYNC digital cockpit & onboard bed power',
      'Available for daily rental or 1.9% APR purchase inquiry',
    ],
  },
];
