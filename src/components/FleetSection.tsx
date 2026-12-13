import React, {useState} from 'react';
import {Check, Gauge, X} from 'lucide-react';
import {VEHICLES, type Vehicle} from '../data/xenosData';
import {XenosEmblem} from './XenosLogo';

interface FleetSectionProps {
  onReserveVehicle: (vehicleName: string) => void;
}

type CategoryFilter = 'All' | Vehicle['category'];

const FILTER_OPTIONS: CategoryFilter[] = [
  'All',
  'Hyper EV',
  'Performance SUV',
  'Grand Tourer',
];

export const FleetSection: React.FC<FleetSectionProps> = ({onReserveVehicle}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [selectedFinishes, setSelectedFinishes] = useState<Record<string, number>>(() => ({
    'apex-gt': 0,
    'aether-suv': 0,
    'vortex-rs': 0,
  }));
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [detailVehicle, setDetailVehicle] = useState<Vehicle | null>(null);

  const visibleVehicles =
    selectedCategory === 'All'
      ? VEHICLES
      : VEHICLES.filter((v) => v.category === selectedCategory);

  const selectFinish = (vehicleId: string, finishIndex: number) => {
    setSelectedFinishes((prev) => ({...prev, [vehicleId]: finishIndex}));
  };

  return (
    <section id="fleet" className="relative border-t border-white/[0.06] bg-[#050507] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
            Most Popular Car Rental Deals
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Discover flagship XENOS electric hypercars and grand tourers built for instant torque,
            effortless range, and uncompromised presence.
          </p>

          {/* Interactive Category Filter Control */}
          <div
            className="mt-8 inline-flex flex-wrap items-center justify-center gap-1 rounded-xl border border-white/10 bg-[#0B0C10] p-1"
            role="group"
            aria-label="Filter fleet by vehicle class"
          >
            {FILTER_OPTIONS.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    active
                      ? 'bg-white text-[#050507] font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {category === 'All' ? 'All Models' : category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Fleet Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {visibleVehicles.map((vehicle, index) => {
            const finishIdx = selectedFinishes[vehicle.id] ?? 0;
            const currentFinish = vehicle.finishes[finishIdx] ?? vehicle.finishes[0];
            const isPrimaryFeatured = index === 1 && selectedCategory === 'All';

            return (
              <article
                key={vehicle.id}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.09] bg-[#0B0C10] transition-transform duration-200 hover:-translate-y-0.5 hover:border-white/25"
              >
                <div>
                  {/* 4:3 Studio Vehicle Image with Zero-Broken-Image Fallback */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#07080B]">
                    {!failedImages[vehicle.id] ? (
                      <img
                        src={vehicle.image}
                        alt={`${vehicle.name} in ${currentFinish.name}`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({...prev, [vehicle.id]: true}))
                        }
                        className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#12151C] to-[#060709] p-6 text-center">
                        <XenosEmblem size={42} />
                        <span className="mt-3 font-display text-sm font-semibold text-zinc-200">
                          {vehicle.name}
                        </span>
                      </div>
                    )}

                    {/* Subtle Scrim & Functional Reserve Control */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/70 to-transparent"
                    />
                    <div className="absolute inset-x-4 top-3.5 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => onReserveVehicle(vehicle.name)}
                        className="rounded-md border border-white/25 bg-black/65 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#050507] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        Reserve
                      </button>
                      <span className="text-xs font-medium text-zinc-200 drop-shadow-sm">
                        {vehicle.availabilityNote}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <span>{vehicle.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{vehicle.horsepower} hp</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{vehicle.zeroToSixty} 0–60</span>
                    </div>

                    <div className="mt-2.5 flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-semibold tracking-tight text-white">
                        {vehicle.name}
                      </h3>

                      {/* Color Swatch Selector */}
                      <div className="flex items-center gap-1.5 pt-1" role="group" aria-label={`Select exterior color for ${vehicle.name}`}>
                        {vehicle.finishes.map((finish, fIdx) => (
                          <button
                            key={finish.name}
                            type="button"
                            onClick={() => selectFinish(vehicle.id, fIdx)}
                            title={finish.name}
                            aria-label={finish.name}
                            aria-pressed={fIdx === finishIdx}
                            className={`h-4 w-4 rounded-full border transition-transform ${
                              fIdx === finishIdx
                                ? 'scale-110 border-white ring-2 ring-white/25'
                                : 'border-white/25 hover:scale-105'
                            }`}
                            style={{backgroundColor: finish.swatch}}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 flex items-baseline justify-between border-t border-white/[0.07] pt-4">
                      <div className="font-mono text-base font-semibold text-white tabular-nums">
                        ${vehicle.dailyRate}
                        <span className="ml-1 font-sans text-xs font-normal text-zinc-400">
                          / day
                        </span>
                      </div>
                      <span className="text-xs text-zinc-400">
                        Color: <span className="text-zinc-200">{currentFinish.name}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => setDetailVehicle(vehicle)}
                    className={`w-full rounded-lg border py-2.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      isPrimaryFeatured
                        ? 'border-white bg-white text-[#050507] hover:bg-zinc-200'
                        : 'border-white/15 bg-white/[0.04] text-zinc-100 hover:border-white/30 hover:bg-white/10'
                    }`}
                  >
                    See More Details
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Vehicle Specification Modal */}
      {detailVehicle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="vehicle-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setDetailVehicle(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0B0C10] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#07080B]">
              <img
                src={detailVehicle.image}
                alt={detailVehicle.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-transparent to-black/40"
              />
              <button
                type="button"
                onClick={() => setDetailVehicle(null)}
                aria-label="Close vehicle details"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-black/70 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#050507]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span>{detailVehicle.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{detailVehicle.drivetrain}</span>
                  </div>
                  <h3
                    id="vehicle-modal-title"
                    className="mt-1 font-display text-2xl font-semibold text-white"
                  >
                    {detailVehicle.name}
                  </h3>
                </div>
                <div className="font-mono text-2xl font-semibold text-white tabular-nums">
                  ${detailVehicle.dailyRate}
                  <span className="ml-1 font-sans text-xs font-normal text-zinc-400">/ day</span>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                {detailVehicle.description}
              </p>

              {/* Tabular Performance Telemetry Grid */}
              <div className="mt-6 grid grid-cols-2 gap-4 border-y border-white/10 py-5 sm:grid-cols-4">
                <div>
                  <span className="text-xs text-zinc-400">Output</span>
                  <p className="mt-1 font-mono text-base font-semibold text-white tabular-nums">
                    {detailVehicle.horsepower} hp
                  </p>
                </div>
                <div>
                  <span className="text-xs text-zinc-400">0–60 mph</span>
                  <p className="mt-1 font-mono text-base font-semibold text-white tabular-nums">
                    {detailVehicle.zeroToSixty}
                  </p>
                </div>
                <div>
                  <span className="text-xs text-zinc-400">Top Speed</span>
                  <p className="mt-1 font-mono text-base font-semibold text-white tabular-nums">
                    {detailVehicle.topSpeedMph} mph
                  </p>
                </div>
                <div>
                  <span className="text-xs text-zinc-400">WLTP Range</span>
                  <p className="mt-1 font-mono text-base font-semibold text-white tabular-nums">
                    {detailVehicle.rangeMiles} mi
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                  <Gauge className="h-3.5 w-3.5" />
                  <span>Standard XENOS Allocation Package</span>
                </div>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {detailVehicle.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-zinc-200">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setDetailVehicle(null)}
                  className="rounded-lg border border-white/15 px-4 py-2.5 text-xs font-semibold text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
                >
                  Back to Fleet
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const model = detailVehicle.name;
                    setDetailVehicle(null);
                    onReserveVehicle(model);
                  }}
                  className="rounded-lg bg-white px-5 py-2.5 text-xs font-semibold text-[#050507] transition-colors hover:bg-zinc-200"
                >
                  Reserve {detailVehicle.name}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
