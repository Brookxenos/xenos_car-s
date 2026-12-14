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
    id: 'mercedes-amg-gtr',
    name: 'Mercedes-AMG GT R',
    rate: 740,
    buy: 'MSRP $164,900 · Lease Available',
    color: 'Selenite Grey',
    swatch: '#525860',
    tag: '-15%',
    powertrain: '4.0L Biturbo V8',
    output: '577 hp',
    drivetrain: 'RWD 7-Speed DCT',
    seating: '2 Seats',
    image: '/images/catalog/mercedes-amg-gtr.jpg',
    description:
      'Designo Selenite Grey Magno finish with bespoke yellow Panamericana grille slats, aero splitters, calipers, and fixed rear wing.',
  },
  {
    id: 'porsche-911-gt2-rs',
    name: 'Porsche 911 GT2 RS',
    rate: 1290,
    buy: 'Collector Spec · $389,000',
    color: 'Chalk Carbon',
    swatch: '#d1d5db',
    tag: '-20%',
    powertrain: '3.8L Twin-Turbo Flat-6',
    output: '700 hp',
    drivetrain: 'RWD 7-Speed PDK',
    seating: '2 Seats',
    image: '/images/catalog/porsche-911-gt2-rs.jpg',
    description:
      'Chalk exterior with exposed carbon-fiber Weissach hood stripe, center-lock forged wheels, PCCB calipers, and rear wing.',
  },
  {
    id: 'bmw-m4-f82',
    name: 'BMW M4 Coupe (F82)',
    rate: 289,
    buy: 'Est. $54,900 · 3.9% APR',
    color: 'Silverstone',
    swatch: '#94a3b8',
    tag: '-10%',
    powertrain: '3.0L TwinPower I-6',
    output: '425 hp',
    drivetrain: 'RWD 7-Speed M-DCT',
    seating: '4 Seats',
    image: '/images/catalog/bmw-m4-f82.jpg',
    description:
      'Silverstone Metallic coupe with satin black BBS forged wheels, yellow calipers, and signature BMW LED corona-ring headlamps.',
  },
  {
    id: 'ferrari-laferrari',
    name: 'Ferrari LaFerrari',
    rate: 1850,
    buy: 'Collector Allocation',
    color: 'Rosso Corsa',
    swatch: '#c81d11',
    tag: 'Flagship',
    powertrain: '6.3L V12 HY-KERS',
    output: '950 hp',
    drivetrain: 'RWD 7-Speed F1 DCT',
    seating: '2 Seats',
    image: '/images/catalog/ferrari-laferrari.jpg',
    description:
      'Rosso Corsa hypercar with Nero Daytona roof, carbon-fiber front splitter, and yellow brake calipers.',
  },
  {
    id: 'lamborghini-aventador-s',
    name: 'Lamborghini Aventador S',
    rate: 1390,
    buy: 'MSRP $421,321',
    color: 'Arancio Argos',
    swatch: '#f97316',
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
    rate: 1150,
    buy: 'MSRP $305,000',
    color: 'Glacier Silver',
    swatch: '#cbd5e1',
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
    rate: 690,
    buy: 'MSRP $138,500',
    color: 'Satin Black',
    swatch: '#121316',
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
    rate: 590,
    buy: 'MSRP $124,000',
    color: 'Solarbeam Yellow',
    swatch: '#f59e0b',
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
    rate: 480,
    buy: 'MSRP $106,500',
    color: 'Guards Red',
    swatch: '#dc2626',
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
    rate: 349,
    buy: 'MSRP $68,300',
    color: 'Agate Grey',
    swatch: '#4b5563',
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
    rate: 449,
    buy: 'MSRP $113,540',
    color: 'Pearl White',
    swatch: '#f8fafc',
    tag: 'AWD',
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
    rate: 489,
    buy: 'Custom Spec · $126,900',
    color: 'Vibrant Crimson',
    swatch: '#dc2626',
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
    id: 'bmw-m3-f80-orange',
    name: 'BMW M3 Sedan (F80)',
    rate: 279,
    buy: 'Est. $56,500',
    color: 'Sakhir Orange',
    swatch: '#c2410c',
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
    rate: 289,
    buy: 'Est. $58,900',
    color: 'Mineral Grey',
    swatch: '#4b5563',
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
    rate: 249,
    buy: 'Est. $49,500',
    color: 'Long Beach Blue',
    swatch: '#0284c7',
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
    rate: 219,
    buy: 'Est. $38,900',
    color: 'Magnetic Gray',
    swatch: '#4b5563',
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
    rate: 199,
    buy: 'Est. $32,500',
    color: 'Gloss Black',
    swatch: '#0f1115',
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
    rate: 239,
    buy: 'Est. $48,500',
    color: 'Pitch Black',
    swatch: '#111317',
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
    rate: 149,
    buy: 'Est. $26,800',
    color: 'Crystal Black',
    swatch: '#141619',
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
    rate: 229,
    buy: 'Lease $549/mo · 39 mos',
    color: 'Arctic Blue',
    swatch: '#284c66',
    tag: 'Lease Offer',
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
    rate: 189,
    buy: 'OTR Price B$70,577',
    color: 'Pearl White',
    swatch: '#f1f5f9',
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
    rate: 209,
    buy: '1.9% APR for 60 mos',
    color: 'Agate Black',
    swatch: '#111317',
    tag: '7-Seater',
    powertrain: '2.3L EcoBoost I-4',
    output: '300 hp',
    drivetrain: 'Intelligent 4WD',
    seating: '7 Seats',
    image: '/images/catalog/ford-explorer.jpg',
    isStudioWhite: true,
    description:
      'Agate Black three-row SUV with satin chrome horizontal grille, roof rails, and 7-passenger comfort.',
  },
  {
    id: 'ford-expedition',
    name: 'Ford Expedition Limited',
    rate: 239,
    buy: 'Est. $54,900',
    color: 'Oxford White',
    swatch: '#f8fafc',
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
    rate: 219,
    buy: '1.9% APR for 60 mos',
    color: 'Agate Black',
    swatch: '#0f1115',
    tag: '4x4 Pickup',
    powertrain: '3.5L EcoBoost V6',
    output: '400 hp',
    drivetrain: '4x4 Shift-on-Fly',
    seating: '5 Seats',
    image: '/images/catalog/ford-f150-xlt.jpg',
    isStudioWhite: true,
    description:
      'Agate Black pickup with Black Appearance mesh grille, amber LED markers, and gloss black alloy wheels.',
  },
  {
    id: 'ford-maverick-xlt-hev',
    name: '2026 Ford Maverick XLT HEV',
    rate: 149,
    buy: 'Lease $399/mo · 36 mos',
    color: 'Azure Gray',
    swatch: '#4f6c86',
    tag: 'Hybrid',
    powertrain: '2.5L Full Hybrid',
    output: '191 hp',
    drivetrain: 'HEV FWD / AWD',
    seating: '5 Seats',
    image: '/images/catalog/ford-maverick-xlt-hev.jpg',
    isStudioWhite: true,
    description:
      'Azure Gray Metallic compact hybrid pickup with honeycomb grille, dark XLT alloys, and FLEXBED utility.',
  },
  {
    id: 'volkswagen-polo',
    name: 'Volkswagen Polo TSI',
    rate: 95,
    buy: 'Est. $17,900',
    color: 'Petrol Blue',
    swatch: '#0f5e78',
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

let showAllVehicles = false;
let activeServiceIndex = 1;

function renderFleetGrid() {
  const grid = document.getElementById('fleet-grid');
  const toggleBtn = document.getElementById('toggle-all-cars');
  if (!grid || !toggleBtn) return;

  const list = showAllVehicles ? VEHICLES : VEHICLES.slice(0, 3);
  grid.innerHTML = list
    .map(
      (car, idx) => `
      <article class="fleet-card ${!showAllVehicles && idx === 1 ? 'is-featured' : ''}">
        <div>
          <div class="fleet-media ${car.isStudioWhite ? 'is-studio-white' : ''}">
            <img src="${car.image}" alt="${car.name} — ${car.color}" loading="lazy" />
            <div class="fleet-top-overlay">
              <button type="button" class="btn-reserve-badge" data-action="reserve" data-car="${car.name}">
                Reserve
              </button>
              <span class="rate-tag">${car.tag}</span>
            </div>
          </div>
          <div class="fleet-body">
            <div class="fleet-title-row">
              <h3 class="fleet-title">${car.name}</h3>
              <span class="fleet-swatch" style="background-color: ${car.swatch}" title="${car.color}"></span>
            </div>
            <p class="fleet-desc">${car.description}</p>
            <div class="fleet-meta-row">
              <span class="fleet-price">$${car.rate} / day</span>
              <span class="fleet-color-label">Color: ${car.color}</span>
            </div>
            <button type="button" class="btn-details" data-action="details" data-id="${car.id}">
              See More Details
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  toggleBtn.textContent = showAllVehicles
    ? 'Show Top 3 Featured Deals'
    : `View All ${VEHICLES.length} Cars`;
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

  select.innerHTML = `<optgroup label="Vehicles (Rent or Ask to Buy)">${vehicleOpts}</optgroup><optgroup label="Repair & Maintenance">${serviceOpts}</optgroup>`;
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

function setActiveService(index) {
  activeServiceIndex = (index + 3) % 3;
  document.querySelectorAll('.service-card').forEach((card, idx) => {
    card.classList.toggle('is-active', idx === activeServiceIndex);
  });
  document.querySelectorAll('.carousel-dot').forEach((dot, idx) => {
    dot.classList.toggle('is-active', idx === activeServiceIndex);
  });
}

document.addEventListener('DOMContentLoaded', () => {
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

  document.getElementById('service-prev')?.addEventListener('click', () => {
    setActiveService(activeServiceIndex - 1);
  });
  document.getElementById('service-next')?.addEventListener('click', () => {
    setActiveService(activeServiceIndex + 1);
  });
  document.querySelectorAll('.carousel-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.getAttribute('data-dot') || '0');
      setActiveService(idx);
    });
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
      if (!car) return;

      openModal(`
        <img src="${car.image}" alt="${car.name}" class="modal-img ${car.isStudioWhite ? 'is-studio-white' : ''}" />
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
