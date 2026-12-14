export interface ExteriorFinish {
  name: string;
  swatch: string;
}

export type VehicleFilterGroup =
  | 'Supercars & Exotics'
  | 'Sports & Performance'
  | 'SUVs, EVs & Trucks';

export interface Vehicle {
  id: string;
  name: string;
  year: number;
  category: string;
  filterGroup: VehicleFilterGroup;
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

export const CONTACT_INFO = {
  brandName: 'XENOS',
  xHandle: '@Brookxenos',
  xUrl: 'https://x.com/Brookxenos',
  email: 'birukasmerom191919@gmail.com',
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
      'From check-engine diagnostics and carbon-ceramic brake overhauls to twin-turbo and high-voltage hybrid servicing, our workshop restores factory tolerances with transparent upfront estimates.',
    turnaround: 'Same-Day Diagnostics',
    guarantee: '24-Month Parts & Labor',
    deliverables: [
      'Full OBD-II, exotic telemetry & high-voltage EV fault scanning',
      'Carbon-ceramic brake, rotor, and track suspension alignment repair',
      'V6, V8, V12, and hybrid drivetrain cooling & transmission servicing',
      'Digital inspection report with technician photo verification',
    ],
  },
  {
    id: 'maintenance',
    index: '02.',
    title: 'Scheduled Maintenance & Care',
    shortDescription:
      'Routine oil, fluid, tire, and multi-point safety maintenance scheduled around your calendar.',
    fullDescription:
      'Protect long-term reliability and collector resale value with manufacturer-interval maintenance. Book your drop-off or enclosed pickup slot in seconds and track service progress directly.',
    turnaround: '2-Hour Express Bay',
    guarantee: 'OEM Interval Certified',
    deliverables: [
      'Synthetic oil, filter, and dual-clutch / AWD fluid exchange',
      'High-speed wheel balancing, alignment, and tire calibration',
      'Battery load testing and climate system sanitization',
      'Complimentary hand wash and interior leather/Alcantara care',
    ],
  },
  {
    id: 'parts',
    index: '03.',
    title: 'Genuine OEM Parts & Protection',
    shortDescription:
      'Authorized factory replacement parts, paint protection film, and detailing backed by manufacturer warranty.',
    fullDescription:
      'We install exclusively serialized OEM assemblies, factory-grade filters, and self-healing paint protection film so every exotic coupe, performance sedan, SUV, and truck performs as engineered.',
    turnaround: 'OEM In-Stock Dispatch',
    guarantee: 'Factory Warranty Preserved',
    deliverables: [
      'Genuine OEM replacement parts across European, US, and Japanese marques',
      'Full-body ceramic coating and self-healing paint protection film',
      'OEM windshield calibration and ADAS radar sensor alignment',
      'Climate-controlled seasonal tire storage and wheel refurbishment',
    ],
  },
];

export const VEHICLES: Vehicle[] = [
  {
    id: 'ferrari-laferrari',
    name: 'Ferrari LaFerrari',
    year: 2016,
    category: 'Hybrid Hypercar',
    filterGroup: 'Supercars & Exotics',
    dailyRate: 1850,
    purchaseHeadline: 'Collector Allocation · Inquiry Only',
    purchaseTerms: 'Verified private acquisition · Enclosed transport & concierge inspection included',
    powertrain: '6.3L V12 HY-KERS',
    output: '950 hp',
    drivetrain: 'RWD 7-Speed F1 DCT',
    seating: '2 Seats',
    image: '/images/catalog/ferrari-laferrari.jpg',
    shortDescription:
      'Finished in Rosso Corsa with a Nero Daytona roof, carbon front splitter, and yellow brake calipers over forged multi-spoke wheels.',
    fullDescription:
      'Ferrari’s flagship V12 hybrid hypercar pairs a 6.3-liter naturally aspirated V12 with HY-KERS electric torque-fill for 950 combined horsepower, active aerodynamic flaps, and carbon-tub chassis rigidity.',
    finishes: [
      {name: 'Rosso Corsa', swatch: '#C81D11'},
      {name: 'Nero Daytona', swatch: '#141518'},
      {name: 'Giallo Modena', swatch: '#EAB308'},
    ],
    highlights: [
      'Carbon-fiber monocoque tub with active front & rear aero',
      '950 hp V12 HY-KERS powertrain revving to 9,250 rpm',
      'Brembo carbon-ceramic brakes with Giallo calipers',
      'Available for curated private showcase or collector inquiry',
    ],
  },
  {
    id: 'lamborghini-aventador-s',
    name: 'Lamborghini Aventador S',
    year: 2020,
    category: 'V12 Supercar',
    filterGroup: 'Supercars & Exotics',
    dailyRate: 1390,
    purchaseHeadline: 'MSRP $421,321 · Collector Finance',
    purchaseTerms: 'Tailored exotic leasing and private purchase financing available',
    powertrain: '6.5L Naturally Aspirated V12',
    output: '730 hp',
    drivetrain: 'All-Wheel Drive',
    seating: '2 Seats',
    image: '/images/catalog/lamborghini-aventador-s.jpg',
    shortDescription:
      'Finished in Arancio Argos pearl orange with hexagonal front aero intakes, gloss black mirrors, and razor-sharp wedge bodywork.',
    fullDescription:
      'The Lamborghini Aventador S combines an unforgettable 6.5-liter naturally aspirated V12 soundtrack with four-wheel steering, pushrod magneto-rheological suspension, and unmistakable scissor-door drama.',
    finishes: [
      {name: 'Arancio Argos', swatch: '#F97316'},
      {name: 'Nero Aldebaran', swatch: '#111317'},
      {name: 'Bianco Isis', swatch: '#E5E7EB'},
    ],
    highlights: [
      '730 hp mid-mounted V12 with 7-speed ISR paddle transmission',
      'Four-wheel steering and EGO customizable drive dynamics',
      'Active three-position rear aerodynamic wing',
      'Available for chauffeur/self-drive rental or acquisition inquiry',
    ],
  },
  {
    id: 'mclaren-720s',
    name: 'McLaren 720S',
    year: 2021,
    category: 'Twin-Turbo Supercar',
    filterGroup: 'Supercars & Exotics',
    dailyRate: 1150,
    purchaseHeadline: 'MSRP $305,000 · Lease Available',
    purchaseTerms: '24-to-48 month exotic lease & warranty-backed purchase options',
    powertrain: '4.0L Twin-Turbo V8',
    output: '710 hp',
    drivetrain: 'RWD 7-Speed SSG',
    seating: '2 Seats',
    image: '/images/catalog/mclaren-720s.jpg',
    shortDescription:
      'Finished in Glacier Silver with a contrast black roof canopy, sculpted eye-socket intakes, and yellow brake calipers.',
    fullDescription:
      'Built around McLaren’s carbon-fiber Monocage II, the 720S delivers featherweight agility, Proactive Chassis Control II, and blistering twin-turbo V8 acceleration wrapped in seamless teardrop aerodynamics.',
    finishes: [
      {name: 'Glacier Silver', swatch: '#CBD5E1'},
      {name: 'Onyx Black', swatch: '#16181D'},
      {name: 'McLaren Orange', swatch: '#EA580C'},
    ],
    highlights: [
      'Carbon-fiber Monocage II chassis with dihedral doors',
      '710 hp twin-turbo V8 launching 0–60 mph in 2.8 seconds',
      'Full-width active rear airbrake & folding driver display',
      'Available for daily luxury rental or direct purchase inquiry',
    ],
  },
  {
    id: 'porsche-911-gt2-rs',
    name: 'Porsche 911 GT2 RS',
    year: 2019,
    category: 'Track Hyper-Coupe',
    filterGroup: 'Supercars & Exotics',
    dailyRate: 1290,
    purchaseHeadline: 'Collector Spec · $389,000',
    purchaseTerms: 'Weissach carbon hood stripe · Verified service history & PPI included',
    powertrain: '3.8L Twin-Turbo Flat-6',
    output: '700 hp',
    drivetrain: 'RWD 7-Speed PDK',
    seating: '2 Seats',
    image: '/images/catalog/porsche-911-gt2-rs.jpg',
    shortDescription:
      'Finished in Chalk with exposed carbon-fiber hood center stripe, center-lock wheels, PCCB yellow calipers, and fixed rear wing.',
    fullDescription:
      'The 991.2 Porsche 911 GT2 RS is the ultimate rear-wheel-drive 911—combining 700 horsepower of twin-turbocharged flat-six thrust with water-injected intercooling, magnesium/carbon weight savings, and Nürburgring-honed downforce.',
    finishes: [
      {name: 'Chalk / Crayon', swatch: '#D1D5DB'},
      {name: 'GT Silver', swatch: '#9CA3AF'},
      {name: 'Guards Red', swatch: '#DC2626'},
    ],
    highlights: [
      'Exposed carbon hood, front fender louvers & fixed carbon wing',
      'Porsche Ceramic Composite Brakes (PCCB) & center-lock wheels',
      'Motorsport-tuned 7-speed PDK with rear-axle steering',
      'Available for weekend rental or collector purchase inquiry',
    ],
  },
  {
    id: 'corvette-z06-c8',
    name: 'Chevrolet Corvette Z06 (Z07)',
    year: 2024,
    category: 'Mid-Engine Supercar',
    filterGroup: 'Supercars & Exotics',
    dailyRate: 690,
    purchaseHeadline: 'MSRP $138,500 · Financing Available',
    purchaseTerms: 'Z07 Aero Package · 3.9% APR collector & performance financing',
    powertrain: '5.5L Flat-Plane V8',
    output: '670 hp',
    drivetrain: 'RWD 8-Speed DCT',
    seating: '2 Seats',
    image: '/images/catalog/corvette-z06-c8.jpg',
    shortDescription:
      'Finished in Satin Black with carbon-fiber front dive planes, Z07 rear wing, red Brembo calipers, and crimson bucket seats.',
    fullDescription:
      'Powered by a hand-assembled 5.5-liter naturally aspirated flat-plane-crank LT6 V8 screaming to 8,600 rpm, this C8 Corvette Z06 with Z07 aero brings race-bred mid-engine balance to street and circuit.',
    finishes: [
      {name: 'Satin Black', swatch: '#121316'},
      {name: 'Torch Red', swatch: '#DC2626'},
      {name: 'Arctic White', swatch: '#E5E7EB'},
    ],
    highlights: [
      '670 hp naturally aspirated LT6 flat-plane-crank V8',
      'Carbon-fiber front splitter, dive planes & high rear Z07 wing',
      'Adrenaline Red GT2 bucket seats with Magnetic Ride 4.0',
      'Available for daily rental or direct purchase inquiry',
    ],
  },
  {
    id: 'mercedes-amg-gtr',
    name: 'Mercedes-AMG GT R',
    year: 2020,
    category: 'Track Grand Tourer',
    filterGroup: 'Supercars & Exotics',
    dailyRate: 740,
    purchaseHeadline: 'MSRP $164,900 · Lease Available',
    purchaseTerms: 'Designo Matte Finish · Bespoke warranty & financing packages',
    powertrain: '4.0L Biturbo V8',
    output: '577 hp',
    drivetrain: 'RWD 7-Speed DCT',
    seating: '2 Seats',
    image: '/images/catalog/mercedes-amg-gtr.jpg',
    shortDescription:
      'Finished in Designo Selenite Grey Magno with bespoke yellow Panamericana grille slats, aero splitters, calipers, and rear wing.',
    fullDescription:
      'Developed at the Nürburgring, this Mercedes-AMG GT R pairs a handcrafted 577 hp hot-V biturbo V8 with active rear-axle steering, nine-stage traction control, and striking yellow exterior highlights.',
    finishes: [
      {name: 'Selenite Grey Magno', swatch: '#525860'},
      {name: 'Obsidian Black', swatch: '#141619'},
      {name: 'Solarbeam Yellow', swatch: '#FACC15'},
    ],
    highlights: [
      'Hand-built One Man, One Engine 4.0L biturbo V8',
      'Forged black cross-spoke wheels & yellow performance calipers',
      'Active aerodynamics with adjustable carbon rear wing',
      'Available for daily rental or collector purchase inquiry',
    ],
  },
  {
    id: 'mercedes-amg-gt-yellow',
    name: 'Mercedes-AMG GT',
    year: 2019,
    category: 'Luxury GT Coupe',
    filterGroup: 'Supercars & Exotics',
    dailyRate: 590,
    purchaseHeadline: 'MSRP $124,000 · 3.4% APR',
    purchaseTerms: 'AMG Solarbeam Yellow · Flexible lease or 60-month finance available',
    powertrain: '4.0L Biturbo V8',
    output: '469 hp',
    drivetrain: 'RWD 7-Speed DCT',
    seating: '2 Seats',
    image: '/images/catalog/mercedes-amg-gt-yellow.jpg',
    shortDescription:
      'Finished in AMG Solarbeam Yellow Metallic with a contrasting black panoramic roof, wide front grille, and long sculpted hood.',
    fullDescription:
      'With front-mid-engine weight distribution and an acoustic twin-turbocharged V8, the Mercedes-AMG GT delivers effortless grand touring luxury on coastal highways without sacrificing razor-sharp turn-in.',
    finishes: [
      {name: 'Solarbeam Yellow', swatch: '#F59E0B'},
      {name: 'Iridium Silver', swatch: '#9CA3AF'},
      {name: 'Obsidian Black', swatch: '#111317'},
    ],
    highlights: [
      '469 hp 4.0L biturbo V8 with selectable AMG Performance Exhaust',
      'Black contrast panoramic glass roof & LED High Performance lamps',
      'Aluminum spaceframe chassis with transaxle DCT layout',
      'Available for weekend rental or direct purchase inquiry',
    ],
  },
  {
    id: 'porsche-718-cayman-gt4',
    name: 'Porsche 718 Cayman GT4',
    year: 2022,
    category: 'Mid-Engine GT Coupe',
    filterGroup: 'Sports & Performance',
    dailyRate: 480,
    purchaseHeadline: 'MSRP $106,500 · Lease Available',
    purchaseTerms: 'Guards Red · Verified low-mileage Porsche allocation available',
    powertrain: '4.0L Flat-6',
    output: '414 hp',
    drivetrain: 'RWD 6-Speed / PDK',
    seating: '2 Seats',
    image: '/images/catalog/porsche-718-cayman-gt4.jpg',
    shortDescription:
      'Finished in Guards Red with Satin Platinum forged wheels, matching red brake calipers, side airblades, and fixed GT4 rear wing.',
    fullDescription:
      'Sharing GT3 front suspension architecture with a naturally aspirated 4.0-liter flat-six, the 718 Cayman GT4 delivers pure mid-engine balance, crisp steering feedback, and track-ready aero.',
    finishes: [
      {name: 'Guards Red', swatch: '#DC2626'},
      {name: 'Agate Grey', swatch: '#52525B'},
      {name: 'Racing Yellow', swatch: '#EAB308'},
    ],
    highlights: [
      '414 hp naturally aspirated 4.0L flat-six revving to 8,000 rpm',
      'GT-spec aerodynamic front splitter and fixed aluminum-stanchion wing',
      'Satin Platinum 20-inch forged wheels with Michelin Cup tires',
      'Available for daily rental or direct purchase inquiry',
    ],
  },
  {
    id: 'porsche-718-cayman',
    name: 'Porsche 718 Cayman',
    year: 2021,
    category: 'Mid-Engine Sports Coupe',
    filterGroup: 'Sports & Performance',
    dailyRate: 349,
    purchaseHeadline: 'MSRP $68,300 · 3.9% APR',
    purchaseTerms: 'Agate Grey Metallic · 36-month lease or purchase financing available',
    powertrain: '2.0L Turbo Flat-4',
    output: '300 hp',
    drivetrain: 'RWD 7-Speed PDK',
    seating: '2 Seats',
    image: '/images/catalog/porsche-718-cayman.jpg',
    shortDescription:
      'Finished in Agate Grey Metallic with gloss black 20-inch Carrera S wheels, sculpted side intakes, and Bi-Xenon headlamps.',
    fullDescription:
      'A benchmark in mid-engine precision, the Porsche 718 Cayman pairs a responsive turbocharged boxer engine with crisp chassis composure and dual luggage compartments for effortless weekend escapes.',
    finishes: [
      {name: 'Agate Grey Metallic', swatch: '#4B5563'},
      {name: 'Jet Black Metallic', swatch: '#141619'},
      {name: 'Carrara White', swatch: '#F1F5F9'},
    ],
    highlights: [
      'Mid-mounted 300 hp turbocharged boxer powertrain',
      'Gloss black 20-inch multi-spoke Porsche alloy wheels',
      'Sport Chrono drive mode selector & dual front/rear trunks',
      'Available for daily rental or direct purchase inquiry',
    ],
  },
  {
    id: 'nissan-gtr-r35-white',
    name: 'Nissan GT-R Premium (R35)',
    year: 2020,
    category: 'AWD Performance Coupe',
    filterGroup: 'Sports & Performance',
    dailyRate: 449,
    purchaseHeadline: 'MSRP $113,540 · Finance Available',
    purchaseTerms: 'Pearl White · Clean title & certified R35 inspection report',
    powertrain: '3.8L Twin-Turbo V6',
    output: '565 hp',
    drivetrain: 'ATTESA E-TS AWD',
    seating: '4 Seats',
    image: '/images/catalog/nissan-gtr-r35-white.jpg',
    shortDescription:
      'Finished in Pearl White with a gloss black front grille surround, dual NACA hood ducts, and iconic red-accented GT-R emblem.',
    fullDescription:
      'Hand-built by Takumi master technicians, the Nissan GT-R R35 channels 565 hp through its rear-transaxle dual-clutch gearbox and predictive ATTESA E-TS all-wheel-drive system for relentless all-weather launch grip.',
    finishes: [
      {name: 'Pearl White', swatch: '#F8FAFC'},
      {name: 'Jet Black', swatch: '#111317'},
      {name: 'Vibrant Red', swatch: '#DC2626'},
    ],
    highlights: [
      'Hand-assembled VR38DETT 3.8L twin-turbo V6 engine',
      'ATTESA E-TS all-wheel drive with Bilstein DampTronic suspension',
      'Carbon-fiber front splitter accents & titanium exhaust tips',
      'Available for daily rental or direct purchase inquiry',
    ],
  },
  {
    id: 'nissan-gtr-r35-red',
    name: 'Nissan GT-R Aero Spec (R35)',
    year: 2021,
    category: 'Track AWD Coupe',
    filterGroup: 'Sports & Performance',
    dailyRate: 489,
    purchaseHeadline: 'Custom Spec · $126,900',
    purchaseTerms: 'Triple-vented carbon hood & carbon lip · Performance financing available',
    powertrain: '3.8L Twin-Turbo V6',
    output: '600 hp',
    drivetrain: 'ATTESA E-TS AWD',
    seating: '4 Seats',
    image: '/images/catalog/nissan-gtr-r35-red.jpg',
    shortDescription:
      'Finished in vibrant crimson red with a triple-vented heat-extraction hood, full carbon front lip, and matte black grille surround.',
    fullDescription:
      'Upgraded with functional triple hood vents for under-hood thermal management and a deep carbon front aerodynamic splitter, this GT-R R35 combines aggressive visual presence with 600-horsepower AWD grip.',
    finishes: [
      {name: 'Vibrant Crimson', swatch: '#DC2626'},
      {name: 'Pearl White', swatch: '#F1F5F9'},
      {name: 'Gun Metallic', swatch: '#4B5563'},
    ],
    highlights: [
      'Triple-louvered heat-extraction hood & carbon front splitter',
      '600 hp calibrated twin-turbo V6 with dual-clutch transmission',
      'LED daytime running lights and wide-stance aero canards',
      'Available for daily rental or enthusiast purchase inquiry',
    ],
  },
  {
    id: 'bmw-m4-f82',
    name: 'BMW M4 Coupe (F82)',
    year: 2019,
    category: 'Performance Coupe',
    filterGroup: 'Sports & Performance',
    dailyRate: 289,
    purchaseHeadline: 'Est. $54,900 · 3.9% APR',
    purchaseTerms: 'Silverstone Metallic · BBS forged wheels & certified M service history',
    powertrain: '3.0L TwinPower Turbo I-6',
    output: '425 hp',
    drivetrain: 'RWD 7-Speed M-DCT',
    seating: '4 Seats',
    image: '/images/catalog/bmw-m4-f82.jpg',
    shortDescription:
      'Finished in Silverstone Metallic with satin black BBS forged wheels, yellow calipers, and signature BMW LED corona-ring headlamps.',
    fullDescription:
      'The F82 BMW M4 Coupe delivers razor-sharp twin-turbocharged inline-six response, lightweight aluminum and carbon-fiber construction, and unmistakable M stance enhanced by forged multi-spoke BBS wheels.',
    finishes: [
      {name: 'Silverstone Metallic', swatch: '#94A3B8'},
      {name: 'Mineral Grey', swatch: '#525860'},
      {name: 'Sakhir Orange', swatch: '#C2410C'},
    ],
    highlights: [
      '425 hp S55 twin-turbo inline-six with Active M Differential',
      'Forged BBS dark satin wheels with yellow performance calipers',
      'Carbon-fiber roof panel & contoured M Sport bucket seats',
      'Available for daily rental or direct purchase inquiry',
    ],
  },
  {
    id: 'bmw-m3-f80-orange',
    name: 'BMW M3 Sedan (F80)',
    year: 2018,
    category: 'Executive Sport Sedan',
    filterGroup: 'Sports & Performance',
    dailyRate: 279,
    purchaseHeadline: 'Est. $56,500 · Lease / Finance',
    purchaseTerms: 'Sakhir Orange Metallic · Carbon roof & gloss black M grilles',
    powertrain: '3.0L TwinPower Turbo I-6',
    output: '425 hp',
    drivetrain: 'RWD 7-Speed M-DCT',
    seating: '5 Seats',
    image: '/images/catalog/bmw-m3-f80-orange.jpg',
    shortDescription:
      'Finished in Sakhir Orange Metallic with an exposed carbon-fiber roof, blacked-out kidney grilles, and muscular wide rear fenders.',
    fullDescription:
      'Combining four-door executive usability with wide-track M chassis hardware, this Sakhir Orange BMW M3 pairs a genuine carbon-fiber roof and twin-turbo inline-six punch with five-passenger refinement.',
    finishes: [
      {name: 'Sakhir Orange', swatch: '#C2410C'},
      {name: 'Mineral Grey', swatch: '#525860'},
      {name: 'Alpine White', swatch: '#F1F5F9'},
    ],
    highlights: [
      'Genuine carbon-fiber roof panel & gloss black M kidney grilles',
      '425 hp S55 twin-turbocharged inline-six engine',
      'Five-seat leather cabin with M-tuned adaptive suspension',
      'Available for daily rental or direct purchase inquiry',
    ],
  },
  {
    id: 'bmw-m3-f80-grey',
    name: 'BMW M3 Competition (F80)',
    year: 2019,
    category: 'Executive Sport Sedan',
    filterGroup: 'Sports & Performance',
    dailyRate: 289,
    purchaseHeadline: 'Est. $58,900 · 3.9% APR',
    purchaseTerms: 'Mineral Grey Metallic · Complete dealer maintenance records included',
    powertrain: '3.0L TwinPower Turbo I-6',
    output: '444 hp',
    drivetrain: 'RWD 7-Speed M-DCT',
    seating: '5 Seats',
    image: '/images/catalog/bmw-m3-f80-grey.jpg',
    shortDescription:
      'Finished in Mineral Grey Metallic with sculpted power-dome hood, M3 badged kidney grille, and deep front cooling intakes.',
    fullDescription:
      'Discreet yet purposeful in Mineral Grey Metallic, this BMW M3 Competition delivers 444 horsepower, recalibrated Adaptive M suspension, and everyday four-door practicality.',
    finishes: [
      {name: 'Mineral Grey', swatch: '#4B5563'},
      {name: 'Black Sapphire', swatch: '#111317'},
      {name: 'Silverstone', swatch: '#94A3B8'},
    ],
    highlights: [
      '444 hp Competition-spec twin-turbo inline-six',
      'Power-dome aluminum hood & wide M front bumper intakes',
      'Four-door sport sedan seating up to five comfortably',
      'Available for daily rental or direct purchase inquiry',
    ],
  },
  {
    id: 'bmw-m2-competition',
    name: 'BMW M2 Coupe (F87)',
    year: 2020,
    category: 'Compact Sport Coupe',
    filterGroup: 'Sports & Performance',
    dailyRate: 249,
    purchaseHeadline: 'Est. $49,500 · Finance Available',
    purchaseTerms: 'Long Beach Blue Metallic · Verified enthusiast history',
    powertrain: '3.0L TwinPower Turbo I-6',
    output: '365 hp',
    drivetrain: 'RWD 7-Speed M-DCT',
    seating: '4 Seats',
    image: '/images/catalog/bmw-m2-competition.jpg',
    shortDescription:
      'Finished in Long Beach Blue Metallic with flared front and rear wheel arches, black M kidney slats, and aggressive corner intakes.',
    fullDescription:
      'Celebrated as BMW’s purest modern driver’s coupe, the Long Beach Blue M2 pairs a compact wheelbase with flared M-track suspension geometry and instant turbocharged inline-six mid-range surge.',
    finishes: [
      {name: 'Long Beach Blue', swatch: '#0284C7'},
      {name: 'Hockenheim Silver', swatch: '#CBD5E1'},
      {name: 'Black Sapphire', swatch: '#141619'},
    ],
    highlights: [
      'Short-wheelbase rear-drive agility with Active M Differential',
      'Long Beach Blue Metallic signature M2 paintwork',
      '365 hp turbocharged inline-six with crisp steering feel',
      'Available for daily rental or direct purchase inquiry',
    ],
  },
  {
    id: 'ford-mustang-gt-steeda',
    name: 'Ford Mustang GT 5.0 (Steeda)',
    year: 2017,
    category: 'V8 Muscle Coupe',
    filterGroup: 'Sports & Performance',
    dailyRate: 219,
    purchaseHeadline: 'Est. $38,900 · 4.2% APR',
    purchaseTerms: 'Magnetic Metallic · Steeda suspension calibration & Coyote 5.0 V8',
    powertrain: '5.0L Coyote V8',
    output: '460 hp',
    drivetrain: 'RWD 6-Speed',
    seating: '4 Seats',
    image: '/images/catalog/ford-mustang-gt-steeda.jpg',
    shortDescription:
      'Finished in Magnetic Gray Metallic with a Coyote GT 5.0 grille emblem, hood extractor vents, and signature LED tri-bar DRLs.',
    fullDescription:
      'Enhanced with Steeda chassis components and a naturally aspirated 5.0-liter Coyote V8, this Mustang GT delivers crisp cornering composure alongside unmistakable V8 rumble.',
    finishes: [
      {name: 'Magnetic Gray', swatch: '#4B5563'},
      {name: 'Shadow Black', swatch: '#111317'},
      {name: 'Oxford White', swatch: '#E5E7EB'},
    ],
    highlights: [
      'Naturally aspirated 5.0L Coyote V8 with quad-tip exhaust',
      'Steeda chassis & suspension upgrades for sharper turn-in',
      'LED tri-bar headlights and fog lamp lower fascia',
      'Available for daily rental or direct purchase inquiry',
    ],
  },
  {
    id: 'ford-mustang-gt-black',
    name: 'Ford Mustang GT Track Pack',
    year: 2014,
    category: 'V8 Muscle Coupe',
    filterGroup: 'Sports & Performance',
    dailyRate: 199,
    purchaseHeadline: 'Est. $32,500 · Finance Available',
    purchaseTerms: 'Gloss Black · Billet splitter rods & directional alloy wheels',
    powertrain: '5.0L Coyote V8',
    output: '420 hp',
    drivetrain: 'RWD 6-Speed Manual',
    seating: '4 Seats',
    image: '/images/catalog/ford-mustang-gt-black.jpg',
    shortDescription:
      'Finished in Gloss Black with a functional hood scoop, billet-rod front splitter, blacked-out mesh grille, and directional alloys.',
    fullDescription:
      'Featuring classic S197 muscle lines upgraded with a track-inspired front splitter, lowered stance, and directional bronze-grey turbine wheels, this Mustang GT brings raw analog V8 character.',
    finishes: [
      {name: 'Gloss Black', swatch: '#0F1115'},
      {name: 'Sterling Gray', swatch: '#525860'},
      {name: 'Race Red', swatch: '#DC2626'},
    ],
    highlights: [
      '420 hp 5.0L Coyote V8 paired with mechanical 6-speed gearbox',
      'Front aerodynamic splitter with stainless support rods',
      'Functional ram-air hood scoop and directional alloy wheels',
      'Available for weekend rental or enthusiast purchase inquiry',
    ],
  },
  {
    id: 'dodge-challenger-srt',
    name: 'Dodge Challenger SRT',
    year: 2021,
    category: 'HEMI Muscle Coupe',
    filterGroup: 'Sports & Performance',
    dailyRate: 239,
    purchaseHeadline: 'Est. $48,500 · 4.5% APR',
    purchaseTerms: 'Pitch Black · Dual matte stripes & 6.4L HEMI V8 powertrain',
    powertrain: '6.4L HEMI V8',
    output: '485 hp',
    drivetrain: 'RWD 8-Speed TorqueFlite',
    seating: '5 Seats',
    image: '/images/catalog/dodge-challenger-srt.jpg',
    shortDescription:
      'Finished in Pitch Black with dual matte charcoal center stripes, dual hood scoops, and iconic quad halo LED headlamps.',
    fullDescription:
      'With 485 horsepower from its naturally aspirated 392 HEMI V8 and spacious five-passenger coupe seating, the Dodge Challenger SRT combines classic boulevard authority with modern highway comfort.',
    finishes: [
      {name: 'Pitch Black', swatch: '#111317'},
      {name: 'Granite Pearl', swatch: '#525860'},
      {name: 'TorRed', swatch: '#DC2626'},
    ],
    highlights: [
      '485 hp 6.4L 392 HEMI V8 with active valve exhaust',
      'Dual matte racing stripes and twin-snorkel performance hood',
      'Quad Air-Catcher halo headlamps & Brembo 6-piston brakes',
      'Available for daily rental or direct purchase inquiry',
    ],
  },
  {
    id: 'subaru-brz',
    name: 'Subaru BRZ Coupe',
    year: 2020,
    category: 'Lightweight Sport Coupe',
    filterGroup: 'Sports & Performance',
    dailyRate: 149,
    purchaseHeadline: 'Est. $26,800 · 3.9% APR',
    purchaseTerms: 'Crystal Black Silica · Front aero lip & black multi-spoke wheels',
    powertrain: '2.0L Boxer Flat-4',
    output: '205 hp',
    drivetrain: 'RWD 6-Speed',
    seating: '4 Seats',
    image: '/images/catalog/subaru-brz.jpg',
    shortDescription:
      'Finished in Crystal Black Silica with matte black multi-spoke wheels, front chin spoiler, and low-slung boxer coupe silhouette.',
    fullDescription:
      'Celebrated for low center-of-gravity handling and tactile steering feedback, this blacked-out Subaru BRZ offers pure rear-wheel-drive balance for canyon roads and daily spirited commuting.',
    finishes: [
      {name: 'Crystal Black Silica', swatch: '#141619'},
      {name: 'World Rally Blue', swatch: '#1D4ED8'},
      {name: 'Ice Silver', swatch: '#CBD5E1'},
    ],
    highlights: [
      'Ultra-low center-of-gravity 2.0L horizontally opposed boxer engine',
      'Torsen limited-slip rear differential for balanced cornering',
      'Front aero lip spoiler & gloss black multi-spoke alloy wheels',
      'Available for daily rental or direct purchase inquiry',
    ],
  },
  {
    id: 'bmw-x3-30-xdrive',
    name: '2026 BMW X3 30 xDrive',
    year: 2026,
    category: 'Luxury SUV',
    filterGroup: 'SUVs, EVs & Trucks',
    dailyRate: 229,
    purchaseHeadline: 'Lease $549/mo · 39 mos',
    purchaseTerms: '$5,299 due at signing · Up to $1,000 loyalty credit for qualified lessees',
    powertrain: '2.0L TwinPower Turbo',
    output: '255 hp',
    drivetrain: 'xDrive AWD',
    seating: '5 Seats',
    image: '/images/catalog/bmw-x3-30-xdrive.jpg',
    shortDescription:
      'Finished in Arctic Race Blue Metallic with an illuminated diagonal kidney grille, sculpted hood, and standard xDrive all-wheel traction.',
    fullDescription:
      'The 2026 BMW X3 30 xDrive blends crisp modern surfacing with responsive mild-hybrid turbo power, curved dual-screen cockpit displays, and confident year-round all-wheel-drive control.',
    finishes: [
      {name: 'Arctic Race Blue', swatch: '#284C66'},
      {name: 'Black Sapphire', swatch: '#14161A'},
      {name: 'Mineral White', swatch: '#E5E7EB'},
    ],
    highlights: [
      'Standard xDrive all-wheel drive traction control',
      'Illuminated geometric kidney grille & LED headlamps',
      'Curved dual-screen iDrive cockpit with wireless CarPlay',
      'Available for daily rental or $549/mo 39-month lease inquiry',
    ],
  },
  {
    id: 'toyota-urban-cruiser',
    name: '2026 Toyota Urban Cruiser',
    year: 2026,
    category: 'Electric SUV',
    filterGroup: 'SUVs, EVs & Trucks',
    dailyRate: 189,
    purchaseHeadline: 'OTR Price B$70,577',
    purchaseTerms: '128 kW Lithium-Ion Battery · 7 SRS Airbags · Toyota Safety Sense',
    powertrain: '128 kW Lithium-Ion EV',
    output: '174 hp',
    drivetrain: 'Electric Drive',
    seating: '5 Seats',
    image: '/images/catalog/toyota-urban-cruiser.jpg',
    shortDescription:
      'Finished in Platinum Pearl White with sharp blue-accented LED headlamps, 128 kW lithium-ion battery, and Toyota Safety Sense.',
    fullDescription:
      'Designed for smarter zero-emission mobility, the 2026 Toyota Urban Cruiser pairs bold architectural lighting and clean crossover versatility with seven SRS airbags and instant electric torque.',
    finishes: [
      {name: 'Platinum Pearl White', swatch: '#F1F5F9'},
      {name: 'Obsidian Roof Contrast', swatch: '#1F2937'},
      {name: 'Steel Silver', swatch: '#9CA3AF'},
    ],
    highlights: [
      '128 kW high-efficiency lithium-ion battery architecture',
      '7 SRS airbags and full Toyota Safety Sense driver suite',
      'Zero-emission silent cabin with fast DC charging',
      'Available for daily rental or direct purchase inquiry',
    ],
  },
  {
    id: 'ford-explorer',
    name: '2026 Ford Explorer',
    year: 2026,
    category: 'Full-Size SUV',
    filterGroup: 'SUVs, EVs & Trucks',
    dailyRate: 209,
    purchaseHeadline: '1.9% APR for 60 mos',
    purchaseTerms: 'Ford Credit Financing + $1,500 Final Days Bonus Cash',
    powertrain: '2.3L EcoBoost I-4',
    output: '300 hp',
    drivetrain: 'Intelligent 4WD',
    seating: '7 Seats',
    image: '/images/catalog/ford-explorer.jpg',
    isStudioWhite: true,
    shortDescription:
      'Finished in Agate Black with a satin chrome horizontal grille, silver lower skid trim, roof rails, and 7-passenger cabin.',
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
    id: 'ford-expedition',
    name: 'Ford Expedition Limited',
    year: 2021,
    category: 'Full-Size 4WD SUV',
    filterGroup: 'SUVs, EVs & Trucks',
    dailyRate: 239,
    purchaseHeadline: 'Est. $54,900 · 3.9% APR',
    purchaseTerms: 'Oxford White · Control Trac 4WD & 8-passenger expedition comfort',
    powertrain: '3.5L EcoBoost V6',
    output: '375 hp',
    drivetrain: 'Control Trac 4WD',
    seating: '8 Seats',
    image: '/images/catalog/ford-expedition.jpg',
    shortDescription:
      'Finished in Oxford White with chrome multi-bar grille, silver 20-inch alloy wheels, and trail-ready three-row cabin capacity.',
    fullDescription:
      'Designed for long-haul family touring and rugged desert trails alike, the Ford Expedition Limited combines twin-turbocharged V6 towing strength with commanding eight-seat interior room.',
    finishes: [
      {name: 'Oxford White', swatch: '#F8FAFC'},
      {name: 'Agate Black', swatch: '#141619'},
      {name: 'Iconic Silver', swatch: '#94A3B8'},
    ],
    highlights: [
      '375 hp 3.5L twin-turbo EcoBoost V6 with 9,300 lb tow rating',
      'Independent rear suspension for smooth highway ride quality',
      'Three spacious rows seating up to eight passengers',
      'Available for daily rental or direct purchase inquiry',
    ],
  },
  {
    id: 'ford-f150-xlt',
    name: '2026 Ford F-150 XLT',
    year: 2026,
    category: 'Full-Size Pickup',
    filterGroup: 'SUVs, EVs & Trucks',
    dailyRate: 219,
    purchaseHeadline: '1.9% APR for 60 mos',
    purchaseTerms: 'Ford Credit Financing + $1,500 Bonus + $1,500 Final Days Cash',
    powertrain: '3.5L EcoBoost V6',
    output: '400 hp',
    drivetrain: '4x4 Shift-on-Fly',
    seating: '5 Seats',
    image: '/images/catalog/ford-f150-xlt.jpg',
    isStudioWhite: true,
    shortDescription:
      'Finished in Agate Black with the Black Appearance mesh grille, amber LED markers, and gloss black alloy wheels.',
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
  {
    id: 'ford-maverick-xlt-hev',
    name: '2026 Ford Maverick XLT HEV',
    year: 2026,
    category: 'Hybrid Pickup',
    filterGroup: 'SUVs, EVs & Trucks',
    dailyRate: 149,
    purchaseHeadline: 'Lease $399/mo · 36 mos',
    purchaseTerms: '$1,398 cash due at signing · Security deposit waived',
    powertrain: '2.5L Full Hybrid',
    output: '191 hp',
    drivetrain: 'HEV FWD / AWD',
    seating: '5 Seats',
    image: '/images/catalog/ford-maverick-xlt-hev.jpg',
    isStudioWhite: true,
    shortDescription:
      'Finished in Azure Gray Metallic with a black honeycomb grille, dark XLT alloy wheels, and agile compact pickup bed utility.',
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
    id: 'volkswagen-polo',
    name: 'Volkswagen Polo TSI',
    year: 2018,
    category: 'Compact City Hatch',
    filterGroup: 'SUVs, EVs & Trucks',
    dailyRate: 95,
    purchaseHeadline: 'Est. $17,900 · Flexible Finance',
    purchaseTerms: 'Petrol Blue Metallic · Fuel-efficient urban commuter option',
    powertrain: '1.2L TSI Turbo I-4',
    output: '110 hp',
    drivetrain: 'FWD 7-Speed DSG',
    seating: '5 Seats',
    image: '/images/catalog/volkswagen-polo.jpg',
    shortDescription:
      'Finished in Petrol Blue Metallic with crisp 10-spoke silver alloy wheels, horizontal chrome grille bar, and five-door hatchback utility.',
    fullDescription:
      'Nimble, economical, and solidly engineered, the Volkswagen Polo TSI provides effortless city parking, punchy turbocharged torque, and German cabin build quality for everyday urban rentals.',
    finishes: [
      {name: 'Petrol Blue Metallic', swatch: '#0F5E78'},
      {name: 'Reflex Silver', swatch: '#CBD5E1'},
      {name: 'Deep Black', swatch: '#141619'},
    ],
    highlights: [
      '1.2L turbocharged TSI engine with smooth DSG shifting',
      'Five-door hatchback versatility and crisp 10-spoke alloys',
      'Compact urban footprint with low fuel consumption',
      'Available for daily rental or direct purchase inquiry',
    ],
  },
];
