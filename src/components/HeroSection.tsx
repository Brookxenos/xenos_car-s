import React, {useState} from 'react';
import {ArrowDownRight, Car, ChevronLeft, ChevronRight, ShoppingBag, Wrench} from 'lucide-react';
import {VEHICLES} from '../data/xenosData';
import {XenosEmblem} from './XenosLogo';

interface HeroSectionProps {
  onViewFleet: () => void;
  onQuickAction: (mode: 'rent' | 'buy' | 'repair', subject?: string) => void;
}

const HERO_SPOTLIGHTS = [
  VEHICLES[0], // Ferrari LaFerrari
  VEHICLES[1], // Lamborghini Aventador S
  VEHICLES[3], // Porsche 911 GT2 RS
  VEHICLES[5], // Mercedes-AMG GT R
  VEHICLES[19], // 2026 BMW X3 30 xDrive
];

export const HeroSection: React.FC<HeroSectionProps> = ({onViewFleet, onQuickAction}) => {
  const [spotIndex, setSpotIndex] = useState(0);
  const current = HERO_SPOTLIGHTS[spotIndex];

  const handlePrev = () => {
    setSpotIndex((prev) => (prev === 0 ? HERO_SPOTLIGHTS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSpotIndex((prev) => (prev === HERO_SPOTLIGHTS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#050507] pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      {/* Subtle architectural X-geometry studio beams */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06)_0%,rgba(5,5,7,0)_70%)]" />
        <svg
          className="absolute left-1/2 top-10 h-[540px] w-[1100px] -translate-x-1/2 opacity-[0.06]"
          viewBox="0 0 1100 540"
          fill="none"
        >
          <line x1="180" y1="0" x2="920" y2="540" stroke="#FFFFFF" strokeWidth="1" />
          <line x1="920" y1="0" x2="180" y2="540" stroke="#FFFFFF" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <div className="mb-5 flex items-center gap-3">
              <XenosEmblem size={28} />
              <span className="font-display text-xs font-medium tracking-[0.26em] text-zinc-400 uppercase">
                XENOS Automotive · 26 Curated Vehicles
              </span>
            </div>

            <h1
              className="font-display font-semibold tracking-tight text-white [text-wrap:balance]"
              style={{fontSize: 'clamp(2.35rem, 4.2vw, 3.85rem)', lineHeight: 1.08}}
            >
              &ldquo;Selling Cars, Building Trust&rdquo;
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400">
              View our full 26-car showroom featuring V12 hypercars, German performance coupes,
              electric SUVs, and trucks. Rent for the day, ask about buying or leasing, or book
              certified repair and maintenance.
            </p>

            {/* Primary CTA + Direct Task Routing */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onViewFleet}
                className="group inline-flex items-center gap-2.5 rounded-lg border border-white bg-white px-5 py-3 text-xs font-semibold text-[#050507] transition-all duration-150 hover:bg-zinc-200 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>View Luxury Cars</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => onQuickAction('rent', current.name)}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-3 text-xs font-medium text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/10 whitespace-nowrap shrink-0"
              >
                <Car className="h-3.5 w-3.5" />
                <span>Rent Cars</span>
              </button>

              <button
                type="button"
                onClick={() => onQuickAction('buy', current.name)}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-3 text-xs font-medium text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/10 whitespace-nowrap shrink-0"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Ask to Buy</span>
              </button>

              <button
                type="button"
                onClick={() => onQuickAction('repair')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-3 text-xs font-medium text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/10 whitespace-nowrap shrink-0"
              >
                <Wrench className="h-3.5 w-3.5" />
                <span>Book Repair</span>
              </button>
            </div>
          </div>

          {/* Right Interactive Flagship Spotlight */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0B0C10]">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#07080B]">
                <img
                  src={current.image}
                  alt={current.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center transition-opacity duration-200"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-transparent to-black/30"
                />

                {/* Subtle Spotlight Step Controls */}
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
                  <span className="font-mono text-xs text-zinc-200 tabular-nums drop-shadow">
                    0{spotIndex + 1} / 0{HERO_SPOTLIGHTS.length} · {current.output}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous spotlight vehicle"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/20 bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#050507]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next spotlight vehicle"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/20 bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#050507]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] px-6 py-4">
                <div>
                  <span className="text-xs text-zinc-400">
                    {current.category} · {current.powertrain}
                  </span>
                  <p className="font-display text-base font-semibold text-white">
                    {current.name}
                  </p>
                </div>
                <div className="text-right">
                  <span className="block font-mono text-sm font-semibold text-white tabular-nums">
                    ${current.dailyRate} / day
                  </span>
                  <span className="block text-xs text-zinc-400">{current.purchaseHeadline}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
