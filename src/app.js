const SERVICES = {
  repair: {
    title: 'Expert Maintenance and Repairs',
    subtitle: 'Same-Day Diagnostics · 24-Month Parts & Labor',
    description:
      'Complete mechanical, electrical, and hybrid powertrain servicing performed by certified specialists. Includes OBD-II fault scanning, carbon-ceramic brake work, alignment, and digital inspection logs.',
    specs: [
      {label: 'Turnaround', value: 'Same-Day Diagnostics'},
      {label: 'Coverage', value: '24-Month Warranty'},
      {label: 'Powertrains', value: 'ICE, Hybrid & EV'},
      {label: 'Booking', value: 'Drop-Off or Enclosed Pickup'},
    ],
  },
  concierge: {
    title: 'Customer-Centric Approach',
    subtitle: 'Transparent Pricing · White-Glove Delivery',
    description:
      'Whether renting for a weekend or inquiring about purchase and lease terms, a dedicated XENOS specialist provides flat-rate clarity, flexible scheduling, and direct X or email support.',
    specs: [
      {label: 'Response', value: 'Direct X & Email Concierge'},
      {label: 'Pricing', value: 'Transparent Flat Rates'},
      {label: 'Delivery', value: 'Residence or Airport Tarmac'},
      {label: 'Support', value: '24/7 Roadside Assistance'},
    ],
  },
  parts: {
    title: 'Quality Parts and Top Products',
    subtitle: 'OEM Serialized Parts · Factory Warranty Safe',
    description:
      'We install exclusively manufacturer-certified replacement parts, forged alloy wheels, self-healing paint protection film, and ceramic coatings to preserve long-term performance and value.',
    specs: [
      {label: 'Components', value: '100% Genuine OEM'},
      {label: 'Protection', value: 'PPF & Ceramic Coating'},
      {label: 'Alignment', value: 'ADAS Sensor Calibration'},
      {label: 'Guarantee', value: 'Factory Warranty Preserved'},
    ],
  },
};

const VEHICLES = [
  {
    id: 'ferrari-laferrari',
    name: 'Ferrari LaFerrari',
    shortMark: 'LAFERRARI',
    heroHeadline: 'The Future of Hybrid Hypercars',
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
    id: 'porsche-718-cayman-gt4',
    name: 'Porsche 718 Cayman GT4',
    shortMark: 'CAYMAN GT4',
    heroHeadline: 'Naturally Aspirated Track Precision',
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
    id: 'nissan-gtr-r35-red',
    name: 'Nissan GT-R Aero Spec (R35)',
    shortMark: 'GT-R AERO',
    heroHeadline: 'Twin-Turbo All-Wheel Dominance',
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
    id: 'lamborghini-aventador-s',
    name: 'Lamborghini Aventador S',
    shortMark: 'AVENTADOR S',
    heroHeadline: '730 Horsepower V12 Presence',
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
    id: 'porsche-911-gt2-rs',
    name: 'Porsche 911 GT2 RS',
    shortMark: '911 GT2 RS',
    heroHeadline: 'Weissach Carbon Track Engineering',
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

const HERO_SLIDES = VEHICLES.slice(0, 5);
const FILTER_GROUPS = ['All', 'Supercars & Exotics', 'Sports & Performance', 'SUVs, EVs & Trucks'];
const LIGHT_STUDIO_IDS = new Set(['ford-explorer', 'ford-f150-xlt', 'ford-maverick-xlt-hev']);

let heroIndex = 0;
let activeFilter = 'All';
let searchQuery = '';
let showAllVehicles = false;

function renderHeroSlide() {
  const car = HERO_SLIDES[heroIndex];
  const markEl = document.getElementById('hero-car-mark');
  const metaEl = document.getElementById('hero-car-meta');
  const headlineEl = document.getElementById('hero-headline');
  const imgEl = document.getElementById('hero-main-img');
  const leftRail = document.getElementById('hero-rail-left');
  const rightRail = document.getElementById('hero-rail-right');

  if (markEl) markEl.textContent = car.shortMark || car.name.toUpperCase();
  if (metaEl) metaEl.textContent = `$${car.rate}/day · ${car.output} · ${car.color}`;
  if (headlineEl) headlineEl.textContent = car.heroHeadline || 'The Future of Curated Performance';
  if (imgEl instanceof HTMLImageElement) {
    imgEl.src = car.image;
    imgEl.alt = `${car.name} — ${car.color}`;
  }

  const dotsMarkup = HERO_SLIDES.map(
    (slide, i) =>
      `<button type="button" class="rail-dot ${i === heroIndex ? 'is-active' : ''}" data-slide="${i}" aria-label="Show ${slide.name}"></button>`
  ).join('');

  if (leftRail) leftRail.innerHTML = dotsMarkup;
  if (rightRail) rightRail.innerHTML = dotsMarkup;
}

function renderFilterTabs() {
  const container = document.getElementById('fleet-filters');
  if (!container) return;

  container.innerHTML = FILTER_GROUPS.map((group) => {
    const count =
      group === 'All' ? VEHICLES.length : VEHICLES.filter((v) => v.group === group).length;
    const label = group === 'All' ? `All Vehicles (${count})` : `${group} (${count})`;
    return `<button type="button" class="filter-tab ${activeFilter === group ? 'is-active' : ''}" data-filter="${group}">${label}</button>`;
  }).join('');
}

function renderFleetGrid() {
  const grid = document.getElementById('fleet-grid');
  const toggleBtn = document.getElementById('toggle-all-cars');
  if (!grid || !toggleBtn) return;

  const q = searchQuery.trim().toLowerCase();
  const filtered = VEHICLES.filter((v) => {
    if (activeFilter !== 'All' && v.group !== activeFilter) return false;
    if (!q) return true;
    return (
      v.name.toLowerCase().includes(q) ||
      v.group.toLowerCase().includes(q) ||
      v.powertrain.toLowerCase().includes(q) ||
      v.description.toLowerCase().includes(q)
    );
  });

  const isExpanded = showAllVehicles || activeFilter !== 'All' || q.length > 0;
  const list = isExpanded ? filtered : filtered.slice(0, 6);

  if (list.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:48px 20px;background:#16181e;border:1px solid rgba(255,255,255,0.1);border-radius:10px;color:#a1a7b3;">No vehicles match "${searchQuery}".</div>`;
  } else {
    grid.innerHTML = list
      .map((car) => {
        const mediaClass = LIGHT_STUDIO_IDS.has(car.id) ? 'fleet-media is-light-studio' : 'fleet-media';
        return `
      <article class="fleet-card">
        <div class="${mediaClass}">
          <img src="${car.image}" alt="${car.name} — ${car.color}" loading="lazy" referrerpolicy="no-referrer" />
          <div class="fleet-top-actions">
            <button type="button" class="btn-shop-now" data-action="reserve" data-car="${car.name}">
              Shop Now
            </button>
            <span class="fleet-tag-label">${car.tag}</span>
          </div>
        </div>
        <div class="fleet-body">
          <h3 class="fleet-title">${car.name}</h3>
          <span class="fleet-kicker">${car.powertrain} &middot; ${car.output} &middot; ${car.seating}</span>
          <p class="fleet-desc">${car.description}</p>
          <div class="fleet-meta-row">
            <span class="fleet-price">$${car.rate}/day</span>
            <span class="fleet-color-label">Color: ${car.color}</span>
          </div>
          <div class="fleet-buy-note">${car.buy}</div>
          <div class="fleet-card-actions">
            <button type="button" class="btn-card-details" data-action="details" data-id="${car.id}">
              See More Details
            </button>
            <button type="button" class="btn-card-rent" data-action="reserve" data-car="${car.name}">
              Rent / Buy
            </button>
          </div>
        </div>
      </article>
    `;
      })
      .join('');
  }

  if (activeFilter === 'All' && !q) {
    toggleBtn.hidden = false;
    toggleBtn.textContent = showAllVehicles
      ? 'Show Top 6 Featured Cars'
      : `View All ${VEHICLES.length} Cars`;
  } else {
    toggleBtn.hidden = true;
  }
}

function populateContactDropdown() {
  const select = document.getElementById('service-select');
  if (!select) return;

  const serviceOpts = Object.values(SERVICES)
    .map((s) => `<option value="Service: ${s.title}">Service: ${s.title}</option>`)
    .join('');

  const vehicleOpts = VEHICLES.map(
    (v) => `<option value="Vehicle: ${v.name}">${v.name} ($${v.rate}/day · ${v.buy})</option>`
  ).join('');

  select.innerHTML = `<optgroup label="Luxury Vehicles (Rent or Ask to Buy)">${vehicleOpts}</optgroup><optgroup label="Car Repair & Maintenance">${serviceOpts}</optgroup>`;
}

function selectInterestAndScroll(value) {
  const select = document.getElementById('service-select');
  if (select instanceof HTMLSelectElement) {
    for (const opt of Array.from(select.options)) {
      if (opt.value.toLowerCase().includes(value.toLowerCase())) {
        select.value = opt.value;
        break;
      }
    }
  }
  const contact = document.getElementById('contact');
  if (contact) {
    contact.scrollIntoView({behavior: 'smooth', block: 'start'});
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

function openVehicleModal(car) {
  openModal(`
    <img src="${car.image}" alt="${car.name}" class="modal-img" />
    <h3 class="modal-title" id="modal-title">${car.name}</h3>
    <p class="modal-sub">Color: ${car.color} · $${car.rate} / day · ${car.buy}</p>
    <p class="modal-text">${car.description}</p>
    <div class="modal-specs">
      <div><span class="spec-label">Powertrain</span><span class="spec-val">${car.powertrain}</span></div>
      <div><span class="spec-label">Output</span><span class="spec-val mono">${car.output}</span></div>
      <div><span class="spec-label">Drivetrain</span><span class="spec-val">${car.drivetrain}</span></div>
      <div><span class="spec-label">Seating</span><span class="spec-val">${car.seating}</span></div>
    </div>
    <div class="modal-actions">
      <button type="button" class="btn-modal-primary" id="modal-rent-btn">Rent or Ask to Buy</button>
    </div>
  `);

  document.getElementById('modal-rent-btn')?.addEventListener('click', () => {
    closeModal();
    selectInterestAndScroll(car.name);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderHeroSlide();
  renderFilterTabs();
  renderFleetGrid();
  populateContactDropdown();

  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener('click', () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      mobileBtn.setAttribute('aria-expanded', String(open));
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.getElementById('header-search-btn')?.addEventListener('click', () => {
    const fleet = document.getElementById('fleet');
    const search = document.getElementById('fleet-search');
    fleet?.scrollIntoView({behavior: 'smooth', block: 'start'});
    if (search instanceof HTMLInputElement) {
      setTimeout(() => search.focus(), 250);
    }
  });

  const handleRailClick = (event) => {
    const btn = event.target instanceof Element ? event.target.closest('button') : null;
    if (!btn) return;
    heroIndex = Number(btn.getAttribute('data-slide') || '0');
    renderHeroSlide();
  };
  document.getElementById('hero-rail-left')?.addEventListener('click', handleRailClick);
  document.getElementById('hero-rail-right')?.addEventListener('click', handleRailClick);

  document.getElementById('hero-main-trigger')?.addEventListener('click', () => {
    openVehicleModal(HERO_SLIDES[heroIndex]);
  });
  document.getElementById('hero-inspect-btn')?.addEventListener('click', () => {
    openVehicleModal(HERO_SLIDES[heroIndex]);
  });

  document.getElementById('arc-segments')?.addEventListener('click', (event) => {
    const seg = event.target instanceof Element ? event.target.closest('button') : null;
    if (!seg) return;

    document.querySelectorAll('.arc-segment').forEach((el) => el.classList.remove('is-active'));
    seg.classList.add('is-active');

    const action = seg.getAttribute('data-action');
    if (action === 'fleet') {
      document.getElementById('fleet')?.scrollIntoView({behavior: 'smooth'});
    } else if (action === 'rent') {
      selectInterestAndScroll(HERO_SLIDES[heroIndex].name);
    } else if (action === 'buy') {
      document.getElementById('fleet')?.scrollIntoView({behavior: 'smooth'});
    } else if (action === 'repair') {
      document.getElementById('services')?.scrollIntoView({behavior: 'smooth'});
    } else if (action === 'contact') {
      document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'});
    }
  });

  document.getElementById('fleet-filters')?.addEventListener('click', (event) => {
    const btn = event.target instanceof Element ? event.target.closest('button') : null;
    if (!btn) return;
    activeFilter = btn.getAttribute('data-filter') || 'All';
    renderFilterTabs();
    renderFleetGrid();
  });

  document.getElementById('fleet-search')?.addEventListener('input', (event) => {
    if (event.target instanceof HTMLInputElement) {
      searchQuery = event.target.value;
      renderFleetGrid();
    }
  });

  document.getElementById('toggle-all-cars')?.addEventListener('click', () => {
    showAllVehicles = !showAllVehicles;
    renderFleetGrid();
  });

  document.getElementById('fleet-grid')?.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target.closest('button') : null;
    if (!target) return;

    const action = target.getAttribute('data-action');
    if (action === 'reserve') {
      const carName = target.getAttribute('data-car') || '';
      selectInterestAndScroll(carName);
    } else if (action === 'details') {
      const id = target.getAttribute('data-id');
      const car = VEHICLES.find((v) => v.id === id);
      if (car) openVehicleModal(car);
    }
  });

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
          <button type="button" class="btn-modal-primary" id="modal-book-btn">Book This Service</button>
        </div>
      `);

      document.getElementById('modal-book-btn')?.addEventListener('click', () => {
        closeModal();
        selectInterestAndScroll(item.title);
      });
    });
  });

  document.querySelectorAll('.service-book-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const title = btn.getAttribute('data-book') || '';
      selectInterestAndScroll(title);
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
    feedback.textContent = `Request ${ref} received for ${service}. We will reply to ${email}.`;
    feedback.classList.add('is-success');
    form.reset();
  });
});
