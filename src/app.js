const SERVICES = {
  repair: {
    title: 'Car Repairs and Maintenance',
    subtitle: 'Routine Servicing & Mechanical Repairs',
    description:
      'Keep your car running safely with regular servicing, engine and brake checks, suspension work, and electrical repairs for gas, hybrid, and electric cars.',
    specs: [
      {label: 'Service', value: 'Maintenance & Repairs'},
      {label: 'Checks', value: 'Engine, Brakes & Battery'},
      {label: 'Vehicles', value: 'Gas, Hybrid & Electric'},
      {label: 'Booking', value: 'Flexible Appointments'},
    ],
  },
  concierge: {
    title: 'Help With Renting and Buying',
    subtitle: 'Clear Prices & Car Guidance',
    description:
      'Need help picking the right car? Our team at XENOS\'S CARS helps you compare features, check daily rental or purchase prices, and choose what fits your budget.',
    specs: [
      {label: 'Rentals', value: 'Daily & Flexible Options'},
      {label: 'Sales', value: 'Clear Car Prices'},
      {label: 'Comparison', value: 'Side-by-Side Specs'},
      {label: 'Support', value: 'Phone, Email & X'},
    ],
  },
  parts: {
    title: 'Quality Car Parts',
    subtitle: 'Reliable Replacement Parts',
    description:
      'We supply reliable replacement parts and everyday car products—including brakes, filters, wheels, and body parts—to keep your vehicle in good condition.',
    specs: [
      {label: 'Parts', value: 'Engine, Brake & Body Parts'},
      {label: 'Quality', value: 'Tested & Reliable'},
      {label: 'Fitment', value: 'Matched to Your Car'},
      {label: 'Care', value: 'Long-Term Reliability'},
    ],
  },
};

const VEHICLES = [
  {
    id: 'porsche-911-gt2-rs',
    name: 'Porsche 911 GT2 RS',
    group: 'Supercars & Exotics',
    rate: 1290,
    buy: 'Collector Spec · $389,000',
    color: 'Chalk Carbon',
    tag: 'Track Hyper-Coupe',
    powertrain: '3.8L Twin-Turbo Flat-6',
    output: '700 hp',
    drivetrain: 'RWD 7-Speed PDK',
    seating: '2 Seats',
    image: '/images/catalog/porsche-911-gt2-rs.jpg',
    description:
      'Chalk exterior with exposed carbon-fiber Weissach hood stripe, center-lock forged wheels, PCCB calipers, and rear wing.',
  },
  {
    id: 'ferrari-laferrari',
    name: 'Ferrari LaFerrari',
    group: 'Supercars & Exotics',
    rate: 1850,
    buy: 'Collector Allocation',
    color: 'Rosso Corsa',
    tag: 'Hybrid Hypercar',
    powertrain: '6.3L V12 HY-KERS',
    output: '950 hp',
    drivetrain: 'RWD 7-Speed F1 DCT',
    seating: '2 Seats',
    image: '/images/catalog/ferrari-laferrari.jpg',
    description:
      'Rosso Corsa hypercar with Nero Daytona roof, carbon-fiber front splitter, and yellow brake calipers.',
  },
  {
    id: 'mercedes-amg-gtr',
    name: 'Mercedes-AMG GT R',
    group: 'Supercars & Exotics',
    rate: 740,
    buy: 'MSRP $164,900',
    color: 'Selenite Grey',
    tag: 'Track GT',
    powertrain: '4.0L Biturbo V8',
    output: '577 hp',
    drivetrain: 'RWD 7-Speed DCT',
    seating: '2 Seats',
    image: '/images/catalog/mercedes-amg-gtr.jpg',
    description:
      'Designo Selenite Grey Magno finish with bespoke yellow Panamericana grille slats, aero splitters, calipers, and fixed rear wing.',
  },
  {
    id: 'bmw-x3-30-xdrive',
    name: '2026 BMW X3 30 xDrive',
    group: 'SUVs, EVs & Trucks',
    rate: 229,
    buy: 'Lease $549/mo · 39 mos',
    color: 'Arctic Blue',
    tag: 'Luxury SUV',
    powertrain: '2.0L TwinPower Turbo',
    output: '255 hp',
    drivetrain: 'xDrive AWD',
    seating: '5 Seats',
    image: '/images/catalog/bmw-x3-30-xdrive.jpg',
    description:
      'Arctic Race Blue Metallic luxury SUV with illuminated diagonal kidney grille and standard xDrive AWD.',
  },
  {
    id: 'toyota-urban-cruiser',
    name: '2026 Toyota Urban Cruiser',
    group: 'SUVs, EVs & Trucks',
    rate: 189,
    buy: 'OTR Price B$70,577',
    color: 'Pearl White',
    tag: '128 kW EV',
    powertrain: '128 kW Lithium-Ion EV',
    output: '174 hp',
    drivetrain: 'Electric Drive',
    seating: '5 Seats',
    image: '/images/catalog/toyota-urban-cruiser.jpg',
    description:
      'Platinum Pearl White electric SUV with 128 kW battery, 7 SRS airbags, and Toyota Safety Sense.',
  },
  {
    id: 'lamborghini-aventador-s',
    name: 'Lamborghini Aventador S',
    group: 'Supercars & Exotics',
    rate: 1390,
    buy: 'MSRP $421,321',
    color: 'Arancio Argos',
    tag: 'V12 Exotic',
    powertrain: '6.5L NA V12',
    output: '730 hp',
    drivetrain: 'All-Wheel Drive',
    seating: '2 Seats',
    image: '/images/catalog/lamborghini-aventador-s.jpg',
    description:
      'Arancio Argos pearl orange V12 flagship with hexagonal front aero intakes and gloss black mirror caps.',
  },
  {
    id: 'mclaren-720s',
    name: 'McLaren 720S',
    group: 'Supercars & Exotics',
    rate: 1150,
    buy: 'MSRP $305,000',
    color: 'Glacier Silver',
    tag: 'Carbon Tub',
    powertrain: '4.0L Twin-Turbo V8',
    output: '710 hp',
    drivetrain: 'RWD 7-Speed SSG',
    seating: '2 Seats',
    image: '/images/catalog/mclaren-720s.jpg',
    description:
      'Glacier Silver supercar with black roof canopy, sculpted eye-socket intakes, and yellow brake calipers.',
  },
  {
    id: 'corvette-z06-c8',
    name: 'Chevrolet Corvette Z06 (Z07)',
    group: 'Supercars & Exotics',
    rate: 690,
    buy: 'MSRP $138,500',
    color: 'Satin Black',
    tag: 'Z07 Aero',
    powertrain: '5.5L Flat-Plane V8',
    output: '670 hp',
    drivetrain: 'RWD 8-Speed DCT',
    seating: '2 Seats',
    image: '/images/catalog/corvette-z06-c8.jpg',
    description:
      'Satin Black mid-engine Z06 with carbon front dive planes, Z07 rear wing, and crimson bucket seats.',
  },
  {
    id: 'mercedes-amg-gt-yellow',
    name: 'Mercedes-AMG GT',
    group: 'Supercars & Exotics',
    rate: 590,
    buy: 'MSRP $124,000',
    color: 'Solarbeam Yellow',
    tag: 'V8 Coupe',
    powertrain: '4.0L Biturbo V8',
    output: '469 hp',
    drivetrain: 'RWD 7-Speed DCT',
    seating: '2 Seats',
    image: '/images/catalog/mercedes-amg-gt-yellow.jpg',
    description:
      'AMG Solarbeam Yellow Metallic coupe with contrasting black panoramic roof and long sculpted hood.',
  },
  {
    id: 'porsche-718-cayman-gt4',
    name: 'Porsche 718 Cayman GT4',
    group: 'Sports & Performance',
    rate: 480,
    buy: 'MSRP $106,500',
    color: 'Guards Red',
    tag: 'Track GT',
    powertrain: '4.0L Flat-6',
    output: '414 hp',
    drivetrain: 'RWD 6-Speed / PDK',
    seating: '2 Seats',
    image: '/images/catalog/porsche-718-cayman-gt4.jpg',
    description:
      'Guards Red studio-spec coupe with Satin Platinum forged wheels, red calipers, and fixed rear wing.',
  },
  {
    id: 'porsche-718-cayman',
    name: 'Porsche 718 Cayman',
    group: 'Sports & Performance',
    rate: 349,
    buy: 'MSRP $68,300',
    color: 'Agate Grey',
    tag: 'Mid-Engine',
    powertrain: '2.0L Turbo Flat-4',
    output: '300 hp',
    drivetrain: 'RWD 7-Speed PDK',
    seating: '2 Seats',
    image: '/images/catalog/porsche-718-cayman.jpg',
    description:
      'Agate Grey Metallic mid-engine sports coupe with gloss black 20-inch Carrera S alloy wheels.',
  },
  {
    id: 'nissan-gtr-r35-white',
    name: 'Nissan GT-R Premium (R35)',
    group: 'Sports & Performance',
    rate: 449,
    buy: 'MSRP $113,540',
    color: 'Pearl White',
    tag: 'AWD Coupe',
    powertrain: '3.8L Twin-Turbo V6',
    output: '565 hp',
    drivetrain: 'ATTESA E-TS AWD',
    seating: '4 Seats',
    image: '/images/catalog/nissan-gtr-r35-white.jpg',
    description:
      'Pearl White R35 with gloss black front fascia, dual NACA hood ducts, and iconic red-accented GT-R badge.',
  },
  {
    id: 'nissan-gtr-r35-red',
    name: 'Nissan GT-R Aero Spec (R35)',
    group: 'Sports & Performance',
    rate: 489,
    buy: 'Custom Spec · $126,900',
    color: 'Vibrant Crimson',
    tag: '600 hp',
    powertrain: '3.8L Twin-Turbo V6',
    output: '600 hp',
    drivetrain: 'ATTESA E-TS AWD',
    seating: '4 Seats',
    image: '/images/catalog/nissan-gtr-r35-red.jpg',
    description:
      'Vibrant red R35 featuring a triple-vented heat-extraction hood and full carbon-fiber front splitter.',
  },
  {
    id: 'bmw-m4-f82',
    name: 'BMW M4 Coupe (F82)',
    group: 'Sports & Performance',
    rate: 289,
    buy: 'Est. $54,900 · 3.9% APR',
    color: 'Silverstone',
    tag: 'M Coupe',
    powertrain: '3.0L TwinPower I-6',
    output: '425 hp',
    drivetrain: 'RWD 7-Speed M-DCT',
    seating: '4 Seats',
    image: '/images/catalog/bmw-m4-f82.jpg',
    description:
      'Silverstone Metallic coupe with satin black BBS forged wheels, yellow calipers, and signature BMW LED corona-ring headlamps.',
  },
  {
    id: 'bmw-m3-f80-orange',
    name: 'BMW M3 Sedan (F80)',
    group: 'Sports & Performance',
    rate: 279,
    buy: 'Est. $56,500',
    color: 'Sakhir Orange',
    tag: 'Carbon Roof',
    powertrain: '3.0L TwinPower I-6',
    output: '425 hp',
    drivetrain: 'RWD 7-Speed M-DCT',
    seating: '5 Seats',
    image: '/images/catalog/bmw-m3-f80-orange.jpg',
    description:
      'Sakhir Orange Metallic four-door sport sedan with exposed carbon roof and blacked-out M kidney grilles.',
  },
  {
    id: 'bmw-m3-f80-grey',
    name: 'BMW M3 Competition (F80)',
    group: 'Sports & Performance',
    rate: 289,
    buy: 'Est. $58,900',
    color: 'Mineral Grey',
    tag: 'Competition',
    powertrain: '3.0L TwinPower I-6',
    output: '444 hp',
    drivetrain: 'RWD 7-Speed M-DCT',
    seating: '5 Seats',
    image: '/images/catalog/bmw-m3-f80-grey.jpg',
    description:
      'Mineral Grey Metallic sedan with sculpted power-dome hood, M3 grille badge, and wide cooling intakes.',
  },
  {
    id: 'bmw-m2-competition',
    name: 'BMW M2 Coupe (F87)',
    group: 'Sports & Performance',
    rate: 249,
    buy: 'Est. $49,500',
    color: 'Long Beach Blue',
    tag: 'Sport Coupe',
    powertrain: '3.0L TwinPower I-6',
    output: '365 hp',
    drivetrain: 'RWD 7-Speed M-DCT',
    seating: '4 Seats',
    image: '/images/catalog/bmw-m2-competition.jpg',
    description:
      'Long Beach Blue Metallic compact rear-drive performance coupe with flared arches and black M grille slats.',
  },
  {
    id: 'ford-mustang-gt-steeda',
    name: 'Ford Mustang GT 5.0 (Steeda)',
    group: 'Sports & Performance',
    rate: 219,
    buy: 'Est. $38,900',
    color: 'Magnetic Gray',
    tag: 'Coyote 5.0',
    powertrain: '5.0L Coyote V8',
    output: '460 hp',
    drivetrain: 'RWD 6-Speed',
    seating: '4 Seats',
    image: '/images/catalog/ford-mustang-gt-steeda.jpg',
    description:
      'Magnetic Metallic muscle coupe with Coyote GT 5.0 emblem, hood extractor vents, and LED tri-bar DRLs.',
  },
  {
    id: 'ford-mustang-gt-black',
    name: 'Ford Mustang GT Track Pack',
    group: 'Sports & Performance',
    rate: 199,
    buy: 'Est. $32,500',
    color: 'Gloss Black',
    tag: 'V8 Coupe',
    powertrain: '5.0L Coyote V8',
    output: '420 hp',
    drivetrain: 'RWD 6-Speed Manual',
    seating: '4 Seats',
    image: '/images/catalog/ford-mustang-gt-black.jpg',
    description:
      'Gloss Black S197 coupe with functional ram-air hood scoop, billet-rod front splitter, and turbine alloys.',
  },
  {
    id: 'dodge-challenger-srt',
    name: 'Dodge Challenger SRT',
    group: 'Sports & Performance',
    rate: 239,
    buy: 'Est. $48,500',
    color: 'Pitch Black',
    tag: '392 HEMI',
    powertrain: '6.4L HEMI V8',
    output: '485 hp',
    drivetrain: 'RWD 8-Speed',
    seating: '5 Seats',
    image: '/images/catalog/dodge-challenger-srt.jpg',
    description:
      'Pitch Black coupe with dual matte charcoal racing stripes, dual hood scoops, and quad halo headlamps.',
  },
  {
    id: 'subaru-brz',
    name: 'Subaru BRZ Coupe',
    group: 'Sports & Performance',
    rate: 149,
    buy: 'Est. $26,800',
    color: 'Crystal Black',
    tag: 'Boxer RWD',
    powertrain: '2.0L Boxer Flat-4',
    output: '205 hp',
    drivetrain: 'RWD 6-Speed',
    seating: '4 Seats',
    image: '/images/catalog/subaru-brz.jpg',
    description:
      'Crystal Black Silica lightweight rear-drive coupe with front chin spoiler and matte black multi-spoke wheels.',
  },
  {
    id: 'ford-explorer',
    name: '2026 Ford Explorer',
    group: 'SUVs, EVs & Trucks',
    rate: 209,
    buy: '1.9% APR for 60 mos',
    color: 'Agate Black',
    tag: '7-Seater',
    powertrain: '2.3L EcoBoost I-4',
    output: '300 hp',
    drivetrain: 'Intelligent 4WD',
    seating: '7 Seats',
    image: '/images/catalog/ford-explorer.jpg',
    description:
      'Agate Black three-row SUV with satin chrome horizontal grille, roof rails, and 7-passenger comfort.',
  },
  {
    id: 'ford-expedition',
    name: 'Ford Expedition Limited',
    group: 'SUVs, EVs & Trucks',
    rate: 239,
    buy: 'Est. $54,900',
    color: 'Oxford White',
    tag: '8-Seater',
    powertrain: '3.5L EcoBoost V6',
    output: '375 hp',
    drivetrain: 'Control Trac 4WD',
    seating: '8 Seats',
    image: '/images/catalog/ford-expedition.jpg',
    description:
      'Oxford White full-size three-row SUV with chrome multi-bar grille and trail-ready 4WD capability.',
  },
  {
    id: 'ford-f150-xlt',
    name: '2026 Ford F-150 XLT',
    group: 'SUVs, EVs & Trucks',
    rate: 219,
    buy: '1.9% APR for 60 mos',
    color: 'Agate Black',
    tag: '4x4 Pickup',
    powertrain: '3.5L EcoBoost V6',
    output: '400 hp',
    drivetrain: '4x4 Shift-on-Fly',
    seating: '5 Seats',
    image: '/images/catalog/ford-f150-xlt.jpg',
    description:
      'Agate Black pickup with Black Appearance mesh grille, amber LED markers, and gloss black alloy wheels.',
  },
  {
    id: 'ford-maverick-xlt-hev',
    name: '2026 Ford Maverick XLT HEV',
    group: 'SUVs, EVs & Trucks',
    rate: 149,
    buy: 'Lease $399/mo · 36 mos',
    color: 'Azure Gray',
    tag: 'Hybrid',
    powertrain: '2.5L Full Hybrid',
    output: '191 hp',
    drivetrain: 'HEV FWD / AWD',
    seating: '5 Seats',
    image: '/images/catalog/ford-maverick-xlt-hev.jpg',
    description:
      'Azure Gray Metallic compact hybrid pickup with honeycomb grille, dark XLT alloys, and FLEXBED utility.',
  },
  {
    id: 'volkswagen-polo',
    name: 'Volkswagen Polo TSI',
    group: 'SUVs, EVs & Trucks',
    rate: 95,
    buy: 'Est. $17,900',
    color: 'Petrol Blue',
    tag: 'City Hatch',
    powertrain: '1.2L TSI Turbo I-4',
    output: '110 hp',
    drivetrain: 'FWD 7-Speed DSG',
    seating: '5 Seats',
    image: '/images/catalog/volkswagen-polo.jpg',
    description:
      'Petrol Blue Metallic 5-door hatchback with 10-spoke silver alloys and smooth DSG urban efficiency.',
  },
];

const FILTER_GROUPS = ['All Cars', 'Sports Cars', 'SUVs and Trucks', 'Electric Cars'];
const LIGHT_STUDIO_IDS = new Set(['ford-explorer', 'ford-f150-xlt', 'ford-maverick-xlt-hev']);

function extractYearAndTitle(name) {
  const match = name.match(/^(20\d{2})\s+(.+)$/);
  if (match) {
    return {year: match[1], title: match[2]};
  }
  return {year: null, title: name};
}

function getFuelType(powertrain) {
  if (/ev\b/i.test(powertrain)) return 'Electric';
  if (/hybrid|hy-kers/i.test(powertrain)) return 'Hybrid';
  return 'Gasoline';
}

function getSimpleCategory(car) {
  if (car.id === 'toyota-urban-cruiser') return 'Electric SUV';
  if (car.id === 'ford-maverick-xlt-hev') return 'Hybrid Truck';
  if (car.id === 'ford-f150-xlt') return 'Pickup Truck';
  if (car.id === 'volkswagen-polo') return 'Hatchback';
  if (car.group === 'SUVs, EVs & Trucks') return 'SUV';
  return 'Sports Car';
}

function matchesCategoryFilter(car, filter) {
  if (filter === 'All Cars') return true;
  if (filter === 'Sports Cars') return car.group !== 'SUVs, EVs & Trucks';
  if (filter === 'SUVs and Trucks') return car.group === 'SUVs, EVs & Trucks';
  if (filter === 'Electric Cars') return car.fuelType === 'Electric' || car.fuelType === 'Hybrid';
  return true;
}

function getTransmission(drivetrain) {
  if (drivetrain.includes('F1 DCT')) return '7-Speed F1 DCT';
  if (drivetrain.includes('M-DCT')) return '7-Speed M-DCT';
  if (drivetrain.includes('8-Speed DCT')) return '8-Speed DCT';
  if (drivetrain.includes('7-Speed DCT')) return '7-Speed DCT';
  if (drivetrain.includes('PDK')) return '7-Speed PDK';
  if (drivetrain.includes('SSG')) return '7-Speed SSG';
  if (drivetrain.includes('DSG')) return '7-Speed DSG';
  if (drivetrain.includes('6-Speed Manual')) return '6-Speed Manual';
  if (drivetrain.includes('6-Speed')) return '6-Speed';
  if (drivetrain.includes('8-Speed')) return '8-Speed Auto';
  if (drivetrain.includes('Electric Drive')) return 'Single-Speed EV';
  return drivetrain;
}

function getPurchaseAvailability(buyText) {
  if (buyText === 'Collector Allocation') return 'By Request';
  if (buyText.includes('Lease')) return 'Lease Available';
  if (buyText.includes('APR')) return 'Finance or Buy';
  return 'Available to Buy';
}

const RENTAL_FLEET = VEHICLES.map((car) => {
  const {year, title} = extractYearAndTitle(car.name);
  const fuelType = getFuelType(car.powertrain);
  return {
    id: car.id,
    fullName: car.name,
    title,
    year,
    group: car.group,
    category: getSimpleCategory(car),
    dailyRate: car.rate,
    availability: 'Available to Rent',
    duration: 'Daily · Flexible',
    transmission: getTransmission(car.drivetrain),
    fuelType,
    powertrain: car.powertrain,
    output: car.output,
    drivetrain: car.drivetrain,
    seating: car.seating,
    color: car.color,
    image: car.image,
    description: car.description,
  };
});

const PURCHASE_FLEET = VEHICLES.map((car) => {
  const {year, title} = extractYearAndTitle(car.name);
  const fuelType = getFuelType(car.powertrain);
  return {
    id: car.id,
    fullName: car.name,
    title,
    year,
    group: car.group,
    category: getSimpleCategory(car),
    sellingPrice: car.buy,
    availability: getPurchaseAvailability(car.buy),
    transmission: getTransmission(car.drivetrain),
    fuelType,
    powertrain: car.powertrain,
    output: car.output,
    drivetrain: car.drivetrain,
    seating: car.seating,
    color: car.color,
    image: car.image,
    description: car.description,
  };
});

let activeServiceIndex = 1;
let rentFilter = 'All Cars';
let rentQuery = '';
let buyFilter = 'All Cars';
let buyQuery = '';

function updateActiveServiceCard(index) {
  activeServiceIndex = (index + 3) % 3;
  document.querySelectorAll('.service-card').forEach((card, i) => {
    card.classList.toggle('is-active', i === activeServiceIndex);
  });
  document.querySelectorAll('.service-dash').forEach((dash, i) => {
    dash.classList.toggle('is-active', i === activeServiceIndex);
  });
}

function renderSectionFilters(containerId, list, currentFilter) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = FILTER_GROUPS.map((group) => {
    const count = list.filter((v) => matchesCategoryFilter(v, group)).length;
    const label = `${group} (${count})`;
    return `<button type="button" class="filter-tab ${currentFilter === group ? 'is-active' : ''}" data-filter="${group}">${label}</button>`;
  }).join('');
}

function filterList(list, filter, query, showAll) {
  const q = query.trim().toLowerCase();
  const filtered = list.filter((v) => {
    if (!matchesCategoryFilter(v, filter)) return false;
    if (!q) return true;
    return (
      v.fullName.toLowerCase().includes(q) ||
      v.category.toLowerCase().includes(q) ||
      v.powertrain.toLowerCase().includes(q) ||
      v.fuelType.toLowerCase().includes(q) ||
      v.transmission.toLowerCase().includes(q) ||
      v.description.toLowerCase().includes(q)
    );
  });
  return showAll ? filtered : filtered.slice(0, 6);
}

function renderRentalGrid(showAll) {
  const grid = document.getElementById('rent-grid');
  if (!grid) return;

  const list = filterList(RENTAL_FLEET, rentFilter, rentQuery, showAll);
  if (list.length === 0) {
    grid.innerHTML = `<div class="fleet-empty">No rental cars match "${rentQuery}".</div>`;
    return;
  }

  grid.innerHTML = list
    .map((car) => {
      const mediaClass = LIGHT_STUDIO_IDS.has(car.id) ? 'fleet-media is-light-studio' : 'fleet-media';
      const metaLine = car.year ? `${car.category} · ${car.year}` : car.category;
      return `
      <article class="fleet-card">
        <div class="${mediaClass}">
          <img src="${car.image}" alt="${car.fullName} — ${car.color}" loading="lazy" referrerpolicy="no-referrer" />
          <span class="fleet-status-badge">${car.availability}</span>
        </div>
        <div class="fleet-body">
          <span class="fleet-category-line">${metaLine}</span>
          <h3 class="fleet-title">${car.title}</h3>
          <p class="fleet-desc">${car.description}</p>
          <dl class="fleet-spec-grid">
            <div class="fleet-spec-item">
              <dt>Transmission</dt>
              <dd>${car.transmission}</dd>
            </div>
            <div class="fleet-spec-item">
              <dt>Fuel Type</dt>
              <dd>${car.fuelType}</dd>
            </div>
            <div class="fleet-spec-item">
              <dt>Power</dt>
              <dd class="mono">${car.output}</dd>
            </div>
            <div class="fleet-spec-item">
              <dt>Rental Term</dt>
              <dd>${car.duration}</dd>
            </div>
          </dl>
          <div class="fleet-card-footer">
            <div class="fleet-price-block">
              <span class="fleet-price-label">Daily Rate</span>
              <span class="fleet-price mono">$${car.dailyRate.toLocaleString()} <small>/ day</small></span>
            </div>
            <div class="fleet-card-actions">
              <button type="button" class="btn-card-primary" data-mode="rent" data-action="book" data-car="${car.fullName}">
                RENT NOW
              </button>
              <button type="button" class="btn-card-secondary" data-mode="rent" data-action="details" data-id="${car.id}">
                VIEW DETAILS
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
    })
    .join('');
}

function renderPurchaseGrid(showAll) {
  const grid = document.getElementById('buy-grid');
  if (!grid) return;

  const list = filterList(PURCHASE_FLEET, buyFilter, buyQuery, showAll);
  if (list.length === 0) {
    grid.innerHTML = `<div class="fleet-empty">No cars for sale match "${buyQuery}".</div>`;
    return;
  }

  grid.innerHTML = list
    .map((car) => {
      const mediaClass = LIGHT_STUDIO_IDS.has(car.id) ? 'fleet-media is-light-studio' : 'fleet-media';
      const metaLine = car.year ? `${car.category} · ${car.year}` : car.category;
      return `
      <article class="fleet-card">
        <div class="${mediaClass}">
          <img src="${car.image}" alt="${car.fullName} — ${car.color}" loading="lazy" referrerpolicy="no-referrer" />
          <span class="fleet-status-badge">${car.availability}</span>
        </div>
        <div class="fleet-body">
          <span class="fleet-category-line">${metaLine}</span>
          <h3 class="fleet-title">${car.title}</h3>
          <p class="fleet-desc">${car.description}</p>
          <dl class="fleet-spec-grid">
            <div class="fleet-spec-item">
              <dt>Engine</dt>
              <dd>${car.powertrain}</dd>
            </div>
            <div class="fleet-spec-item">
              <dt>Transmission</dt>
              <dd>${car.transmission}</dd>
            </div>
            <div class="fleet-spec-item">
              <dt>Fuel Type</dt>
              <dd>${car.fuelType}</dd>
            </div>
            <div class="fleet-spec-item">
              <dt>Power</dt>
              <dd class="mono">${car.output}</dd>
            </div>
          </dl>
          <div class="fleet-card-footer">
            <div class="fleet-price-block">
              <span class="fleet-price-label">Price</span>
              <span class="fleet-price mono">${car.sellingPrice}</span>
            </div>
            <div class="fleet-card-actions">
              <button type="button" class="btn-card-primary" data-mode="buy" data-action="book" data-car="${car.fullName}">
                BUY NOW
              </button>
              <button type="button" class="btn-card-secondary" data-mode="buy" data-action="details" data-id="${car.id}">
                VIEW DETAILS
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
    })
    .join('');
}

function populateContactDropdown() {
  const select = document.getElementById('service-select');
  if (!(select instanceof HTMLSelectElement)) return;

  const serviceOpts = Object.values(SERVICES)
    .map((s) => `<option value="Service: ${s.title}">Service: ${s.title}</option>`)
    .join('');

  const rentOpts = RENTAL_FLEET.map(
    (v) => `<option value="Rent: ${v.fullName}">Rent ${v.fullName} ($${v.dailyRate}/day)</option>`
  ).join('');

  const buyOpts = PURCHASE_FLEET.map(
    (v) => `<option value="Buy: ${v.fullName}">Buy ${v.fullName} (${v.sellingPrice})</option>`
  ).join('');

  select.innerHTML = [
    `<optgroup label="Rent a Car">${rentOpts}</optgroup>`,
    `<optgroup label="Buy a Car">${buyOpts}</optgroup>`,
    `<optgroup label="Car Services">${serviceOpts}</optgroup>`,
  ].join('');

  const params = new URLSearchParams(window.location.search);
  const preselect = params.get('select');
  const mode = params.get('mode');
  if (preselect) {
    const targetPrefix = mode === 'rent' ? 'rent: ' : mode === 'buy' ? 'buy: ' : '';
    const needle = `${targetPrefix}${preselect}`.toLowerCase();
    for (const opt of Array.from(select.options)) {
      if (opt.value.toLowerCase().includes(needle)) {
        select.value = opt.value;
        return;
      }
    }
    for (const opt of Array.from(select.options)) {
      if (opt.value.toLowerCase().includes(preselect.toLowerCase())) {
        select.value = opt.value;
        break;
      }
    }
  }
}

function selectInterestOrNavigate(value, mode = '') {
  const select = document.getElementById('service-select');
  if (select instanceof HTMLSelectElement) {
    const prefix = mode === 'rent' ? 'rent: ' : mode === 'buy' ? 'buy: ' : '';
    const needle = `${prefix}${value}`.toLowerCase();
    let matched = false;
    for (const opt of Array.from(select.options)) {
      if (opt.value.toLowerCase().includes(needle)) {
        select.value = opt.value;
        matched = true;
        break;
      }
    }
    if (!matched) {
      for (const opt of Array.from(select.options)) {
        if (opt.value.toLowerCase().includes(value.toLowerCase())) {
          select.value = opt.value;
          break;
        }
      }
    }
    const contact = document.getElementById('contact');
    contact?.scrollIntoView({behavior: 'smooth', block: 'start'});
  } else {
    const modeParam = mode ? `&mode=${encodeURIComponent(mode)}` : '';
    window.location.href = `/contact.html?select=${encodeURIComponent(value)}${modeParam}`;
  }
}

function openModal(html) {
  const modal = document.getElementById('detail-modal');
  const body = document.getElementById('modal-body');
  if (!modal || !body) return;
  body.innerHTML = html;
  modal.hidden = false;
}

function closeModal() {
  const modal = document.getElementById('detail-modal');
  if (modal) modal.hidden = true;
}

function openRentalModal(car) {
  const yearRow = car.year
    ? `<div><span class="spec-label">Year</span><span class="spec-val mono">${car.year}</span></div>`
    : `<div><span class="spec-label">Category</span><span class="spec-val">${car.category}</span></div>`;

  openModal(`
    <img src="${car.image}" alt="${car.fullName}" class="modal-img" />
    <h3 class="modal-title" id="modal-title">${car.fullName}</h3>
    <p class="modal-sub">${car.availability} &middot; $${car.dailyRate.toLocaleString()} / day &middot; ${car.duration}</p>
    <p class="modal-text">${car.description}</p>
    <div class="modal-specs">
      ${yearRow}
      <div><span class="spec-label">Engine</span><span class="spec-val">${car.powertrain}</span></div>
      <div><span class="spec-label">Transmission</span><span class="spec-val">${car.transmission}</span></div>
      <div><span class="spec-label">Fuel Type</span><span class="spec-val">${car.fuelType}</span></div>
      <div><span class="spec-label">Power</span><span class="spec-val mono">${car.output}</span></div>
      <div><span class="spec-label">Seats</span><span class="spec-val">${car.seating}</span></div>
    </div>
    <div class="modal-actions">
      <button type="button" class="btn-modal-primary" id="modal-rent-btn">RENT NOW</button>
    </div>
  `);

  document.getElementById('modal-rent-btn')?.addEventListener('click', () => {
    closeModal();
    selectInterestOrNavigate(car.fullName, 'rent');
  });
}

function openPurchaseModal(car) {
  const yearRow = car.year
    ? `<div><span class="spec-label">Year</span><span class="spec-val mono">${car.year}</span></div>`
    : `<div><span class="spec-label">Category</span><span class="spec-val">${car.category}</span></div>`;

  openModal(`
    <img src="${car.image}" alt="${car.fullName}" class="modal-img" />
    <h3 class="modal-title" id="modal-title">${car.fullName}</h3>
    <p class="modal-sub">${car.availability} &middot; ${car.sellingPrice} &middot; Color: ${car.color}</p>
    <p class="modal-text">${car.description}</p>
    <div class="modal-specs">
      ${yearRow}
      <div><span class="spec-label">Engine</span><span class="spec-val">${car.powertrain}</span></div>
      <div><span class="spec-label">Transmission</span><span class="spec-val">${car.transmission}</span></div>
      <div><span class="spec-label">Fuel Type</span><span class="spec-val">${car.fuelType}</span></div>
      <div><span class="spec-label">Power</span><span class="spec-val mono">${car.output}</span></div>
      <div><span class="spec-label">Drivetrain</span><span class="spec-val">${car.drivetrain}</span></div>
    </div>
    <div class="modal-actions">
      <button type="button" class="btn-modal-primary" id="modal-buy-btn">BUY NOW</button>
    </div>
  `);

  document.getElementById('modal-buy-btn')?.addEventListener('click', () => {
    closeModal();
    selectInterestOrNavigate(car.fullName, 'buy');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.getAttribute('data-page') || 'home';
  const showFullShowroom = page === 'cars';

  renderSectionFilters('rent-filters', RENTAL_FLEET, rentFilter);
  renderSectionFilters('buy-filters', PURCHASE_FLEET, buyFilter);
  renderRentalGrid(showFullShowroom);
  renderPurchaseGrid(showFullShowroom);
  populateContactDropdown();
  if (page === 'home' || page === 'services') {
    updateActiveServiceCard(activeServiceIndex);
  }

  const header = document.querySelector('.site-header');
  if (header && page === 'home') {
    const syncHeaderState = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    syncHeaderState();
    window.addEventListener('scroll', syncHeaderState, {passive: true});
  }

  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (mobileBtn && mobileNav) {
    const closeMobileMenu = () => {
      mobileNav.hidden = true;
      mobileBtn.setAttribute('aria-expanded', 'false');
      header?.classList.remove('is-menu-open');
    };
    mobileBtn.addEventListener('click', () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      mobileBtn.setAttribute('aria-expanded', String(open));
      header?.classList.toggle('is-menu-open', open);
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 860 && !mobileNav.hidden) closeMobileMenu();
    });
  }

  document.getElementById('service-prev')?.addEventListener('click', () => {
    updateActiveServiceCard(activeServiceIndex - 1);
  });
  document.getElementById('service-next')?.addEventListener('click', () => {
    updateActiveServiceCard(activeServiceIndex + 1);
  });
  document.getElementById('service-indicators')?.addEventListener('click', (event) => {
    const btn = event.target instanceof Element ? event.target.closest('button') : null;
    if (!btn) return;
    updateActiveServiceCard(Number(btn.getAttribute('data-index') || '1'));
  });

  document.getElementById('rent-filters')?.addEventListener('click', (event) => {
    const btn = event.target instanceof Element ? event.target.closest('button') : null;
    if (!btn) return;
    rentFilter = btn.getAttribute('data-filter') || 'All Cars';
    renderSectionFilters('rent-filters', RENTAL_FLEET, rentFilter);
    renderRentalGrid(showFullShowroom);
  });

  document.getElementById('rent-search')?.addEventListener('input', (event) => {
    if (event.target instanceof HTMLInputElement) {
      rentQuery = event.target.value;
      renderRentalGrid(showFullShowroom);
    }
  });

  document.getElementById('buy-filters')?.addEventListener('click', (event) => {
    const btn = event.target instanceof Element ? event.target.closest('button') : null;
    if (!btn) return;
    buyFilter = btn.getAttribute('data-filter') || 'All Cars';
    renderSectionFilters('buy-filters', PURCHASE_FLEET, buyFilter);
    renderPurchaseGrid(showFullShowroom);
  });

  document.getElementById('buy-search')?.addEventListener('input', (event) => {
    if (event.target instanceof HTMLInputElement) {
      buyQuery = event.target.value;
      renderPurchaseGrid(showFullShowroom);
    }
  });

  const handleGridClick = (event) => {
    const target = event.target instanceof Element ? event.target.closest('button') : null;
    if (!target) return;

    const action = target.getAttribute('data-action');
    const mode = target.getAttribute('data-mode') || '';
    if (action === 'book') {
      const carName = target.getAttribute('data-car') || '';
      selectInterestOrNavigate(carName, mode);
    } else if (action === 'details') {
      const id = target.getAttribute('data-id');
      if (mode === 'rent') {
        const car = RENTAL_FLEET.find((v) => v.id === id);
        if (car) openRentalModal(car);
      } else {
        const car = PURCHASE_FLEET.find((v) => v.id === id);
        if (car) openPurchaseModal(car);
      }
    }
  };

  document.getElementById('rent-grid')?.addEventListener('click', handleGridClick);
  document.getElementById('buy-grid')?.addEventListener('click', handleGridClick);

  document.querySelectorAll('.service-read-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-service');
      const item = key && key in SERVICES ? SERVICES[/** @type {keyof typeof SERVICES} */ (key)] : null;
      if (!item) return;

      openModal(`
        <h3 class="modal-title" id="modal-title">${item.title}</h3>
        <p class="modal-sub">${item.subtitle}</p>
        <p class="modal-text">${item.description}</p>
        <div class="modal-specs">
          ${item.specs
            .map(
              (sp) =>
                `<div><span class="spec-label">${sp.label}</span><span class="spec-val">${sp.value}</span></div>`
            )
            .join('')}
        </div>
        <div class="modal-actions">
          <button type="button" class="btn-modal-primary" id="modal-book-btn">BOOK THIS SERVICE</button>
        </div>
      `);

      document.getElementById('modal-book-btn')?.addEventListener('click', () => {
        closeModal();
        selectInterestOrNavigate(item.title);
      });
    });
  });

  document.getElementById('modal-close')?.addEventListener('click', closeModal);
  document.getElementById('detail-modal')?.addEventListener('click', (event) => {
    if (event.target === event.currentTarget) closeModal();
  });

  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!(form instanceof HTMLFormElement) || !feedback) return;

    const first = /** @type {HTMLInputElement | null} */ (document.getElementById('first-name'))?.value.trim() || '';
    const last = /** @type {HTMLInputElement | null} */ (document.getElementById('last-name'))?.value.trim() || '';
    const email = /** @type {HTMLInputElement | null} */ (document.getElementById('email'))?.value.trim() || '';
    const phone = /** @type {HTMLInputElement | null} */ (document.getElementById('phone'))?.value.trim() || '';
    const service = /** @type {HTMLSelectElement | null} */ (document.getElementById('service-select'))?.value || '';

    feedback.className = 'form-feedback';
    if (!first || !last) {
      feedback.textContent = 'Please enter your first and last name.';
      feedback.classList.add('is-error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      feedback.textContent = 'Please enter a valid email address.';
      feedback.classList.add('is-error');
      return;
    }
    if (phone.replace(/\D/g, '').length < 7) {
      feedback.textContent = 'Please enter a valid phone number.';
      feedback.classList.add('is-error');
      return;
    }

    const ref = `XNS-${Math.floor(1000 + Math.random() * 9000)}`;
    feedback.textContent = `Thank you! Message ${ref} received for ${service}. We will reply to ${email}.`;
    feedback.classList.add('is-success');
    form.reset();
  });
});
