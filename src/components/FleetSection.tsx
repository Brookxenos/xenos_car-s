import React, {useMemo, useState} from 'react';
import {Car, Check, ChevronDown, ChevronUp, Eye, Search, ShoppingBag, X} from 'lucide-react';
import {VEHICLES, type Vehicle, type VehicleFilterGroup} from '../data/xenosData';
import {XenosEmblem} from './XenosLogo';

interface FleetSectionProps {
  onRentVehicle: (vehicleName: string) => void;
  onBuyVehicle: (vehicleName: string) => void;
}

type FleetFilter = 'All' | VehicleFilterGroup;

const FILTER_OPTIONS: {value: FleetFilter; label: string}[] = [
  {value: 'All', label: 'All Vehicles'},
  {value: 'Supercars & Exotics', label: 'Supercars & Exotics'},
  {value: 'Sports & Performance', label: 'Sports & Performance'},
  {value: 'SUVs, EVs & Trucks', label: 'SUVs, EVs & Trucks'},
];

export const FleetSection: React.FC<FleetSectionProps> = ({onRentVehicle, onBuyVehicle}) => {
  const [selectedFilter, setSelectedFilter] = useState<FleetFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [selectedFinishes, setSelectedFinishes] = useState<Record<string, number>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [detailVehicle, setDetailVehicle] = useState<Vehicle | null>(null);

  const filteredVehicles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return VEHICLES.filter((v) => {
      const matchesGroup = selectedFilter === 'All' || v.filterGroup === selectedFilter;
      if (!matchesGroup) return false;
      if (!query) return true;
      return (
        v.name.toLowerCase().includes(query) ||
        v.category.toLowerCase().includes(query) ||
        v.powertrain.toLowerCase().includes(query) ||
        v.shortDescription.toLowerCase().includes(query)
      );
    });
  }, [selectedFilter, searchQuery]);

  const isFilteredOrExpanded =
    showAll || selectedFilter !== 'All' || searchQuery.trim().length > 0;

  const visibleVehicles = isFilteredOrExpanded
    ? filteredVehicles
    : filteredVehicles.slice(0, 9);

  const selectFinish = (vehicleId: string, finishIndex: number) => {
    setSelectedFinishes((prev) => ({...prev, [vehicleId]: finishIndex}));
  };

  return (
    <section id="fleet" className="relative border-t border-white/[0.06] bg-[#050507] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
            View, Rent &amp; Buy Luxury Vehicles
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Browse all {VEHICLES.length} vehicles in our showroom—each framed uniformly at 800×600
            with verified specifications, daily rental pricing, and direct purchase options.
          </p>
        </div>

        {/* Category Filter Tabs & Search Bar */}
        <div className="mt-10 flex flex-col items-stretch justify-between gap-4 lg:flex-row lg:items-center">
          <div
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0B0C10] p-1"
            role="group"
            aria-label="Filter vehicles by category"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = selectedFilter === opt.value;
              const count =
                opt.value === 'All'
                  ? VEHICLES.length
                  : VEHICLES.filter((v) => v.filterGroup === opt.value).length;

              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setSelectedFilter(opt.value)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    active
                      ? 'bg-white text-[#050507] font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {opt.label}{' '}
                  <span className={`font-mono tabular-nums ${active ? 'text-zinc-700' : 'text-zinc-500'}`}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search model, engine, or marque..."
              aria-label="Search showroom vehicles"
              className="w-full rounded-xl border border-white/10 bg-[#0B0C10] py-2.5 pl-10 pr-4 text-xs text-white placeholder:text-zinc-500 focus:border-white/35 focus:outline-none"
            />
          </div>
        </div>

        {/* Showroom Vehicle Grid */}
        {visibleVehicles.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-white/10 bg-[#0B0C10] p-12 text-center">
            <p className="font-display text-lg font-semibold text-white">
              No vehicles match &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-2 text-xs text-zinc-400">
              Try searching for Ferrari, Porsche, BMW, Nissan, Mercedes, or Ford.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedFilter('All');
              }}
              className="mt-5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#050507] hover:bg-zinc-200"
            >
              Reset Showroom Filter
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {visibleVehicles.map((vehicle) => {
              const finishIdx = selectedFinishes[vehicle.id] ?? 0;
              const currentFinish = vehicle.finishes[finishIdx] ?? vehicle.finishes[0];

              return (
                <article
                  key={vehicle.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.09] bg-[#0B0C10] transition-transform duration-200 hover:-translate-y-0.5 hover:border-white/25"
                >
                  <div>
                    {/* Uniform 800x600 (4:3) Image Stage */}
                    <div
                      className={`relative aspect-[4/3] w-full overflow-hidden ${
                        vehicle.isStudioWhite ? 'bg-white' : 'bg-[#07080B]'
                      }`}
                    >
                      {!failedImages[vehicle.id] ? (
                        <img
                          src={vehicle.image}
                          alt={`${vehicle.name} — ${currentFinish.name}`}
                          loading="lazy"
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

                      <button
                        type="button"
                        onClick={() => setDetailVehicle(vehicle)}
                        aria-label={`View full details for ${vehicle.name}`}
                        className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-black/75 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#050507]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>View</span>
                      </button>
                    </div>

                    {/* Consistent Card Body */}
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs text-zinc-400">
                        <span className="truncate">{vehicle.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums shrink-0">{vehicle.output}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{vehicle.seating}</span>
                      </div>

                      <div className="mt-2.5 flex items-start justify-between gap-3">
                        <h3 className="font-display text-lg font-semibold tracking-tight text-white">
                          {vehicle.name}
                        </h3>

                        <div
                          className="flex items-center gap-1.5 pt-1 shrink-0"
                          role="group"
                          aria-label={`Select exterior finish for ${vehicle.name}`}
                        >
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

                      <p className="mt-2.5 min-h-[3.75rem] text-xs leading-relaxed text-zinc-400">
                        {vehicle.shortDescription}
                      </p>

                      {/* Consistent Pricing Comparison */}
                      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/[0.07] pt-4">
                        <div>
                          <span className="block text-[11px] text-zinc-500">Rent Rate</span>
                          <span className="font-mono text-sm font-semibold text-white tabular-nums">
                            ${vehicle.dailyRate}
                            <span className="font-sans text-xs font-normal text-zinc-400"> / day</span>
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="block text-[11px] text-zinc-500">Buy / Lease</span>
                          <span className="block truncate font-mono text-xs font-medium text-zinc-200 tabular-nums">
                            {vehicle.purchaseHeadline}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Consistent Rent + Ask to Buy Buttons */}
                  <div className="grid grid-cols-2 gap-2.5 px-6 pb-6">
                    <button
                      type="button"
                      onClick={() => onRentVehicle(vehicle.name)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white bg-white py-2.5 text-xs font-semibold text-[#050507] transition-colors hover:bg-zinc-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <Car className="h-3.5 w-3.5" />
                      <span>Rent Car</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onBuyVehicle(vehicle.name)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] py-2.5 text-xs font-semibold text-zinc-100 transition-colors hover:border-white/30 hover:bg-white/10 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>Ask to Buy</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Expand / Collapse All 26 Vehicles */}
        {selectedFilter === 'All' && !searchQuery.trim() && filteredVehicles.length > 9 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0B0C10] px-6 py-3 text-xs font-semibold text-white transition-colors hover:border-white/35 hover:bg-white/10"
            >
              {showAll ? (
                <>
                  <span>Show Top 9 Featured Vehicles</span>
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  <span>View All {filteredVehicles.length} Vehicles in Showroom</span>
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Full Vehicle Specification Modal */}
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
            <div
              className={`relative aspect-[4/3] w-full overflow-hidden ${
                detailVehicle.isStudioWhite ? 'bg-white' : 'bg-[#07080B]'
              }`}
            >
              <img
                src={detailVehicle.image}
                alt={detailVehicle.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
              <button
                type="button"
                onClick={() => setDetailVehicle(null)}
                aria-label="Close vehicle details"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-black/75 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#050507]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span>{detailVehicle.year}</span>
                    <span aria-hidden="true">·</span>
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
                <div className="text-right">
                  <div className="font-mono text-xl font-semibold text-white tabular-nums">
                    ${detailVehicle.dailyRate}
                    <span className="ml-1 font-sans text-xs font-normal text-zinc-400">/ day</span>
                  </div>
                  <p className="text-xs text-zinc-400">{detailVehicle.purchaseHeadline}</p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                {detailVehicle.fullDescription}
              </p>

              <p className="mt-3 text-xs text-zinc-400">
                Purchase &amp; Financing:{' '}
                <span className="text-zinc-200">{detailVehicle.purchaseTerms}</span>
              </p>

              {/* Consistent 4-Column Specification Matrix */}
              <div className="mt-6 grid grid-cols-2 gap-4 border-y border-white/10 py-5 sm:grid-cols-4">
                <div>
                  <span className="text-xs text-zinc-400">Powertrain</span>
                  <p className="mt-1 text-sm font-semibold text-white">{detailVehicle.powertrain}</p>
                </div>
                <div>
                  <span className="text-xs text-zinc-400">Output</span>
                  <p className="mt-1 font-mono text-sm font-semibold text-white tabular-nums">
                    {detailVehicle.output}
                  </p>
                </div>
                <div>
                  <span className="text-xs text-zinc-400">Drivetrain</span>
                  <p className="mt-1 text-sm font-semibold text-white">{detailVehicle.drivetrain}</p>
                </div>
                <div>
                  <span className="text-xs text-zinc-400">Capacity</span>
                  <p className="mt-1 text-sm font-semibold text-white">{detailVehicle.seating}</p>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-xs font-medium text-zinc-400">Vehicle Highlights</p>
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
                  onClick={() => {
                    const model = detailVehicle.name;
                    setDetailVehicle(null);
                    onBuyVehicle(model);
                  }}
                  className="rounded-lg border border-white/20 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Ask About Buying
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const model = detailVehicle.name;
                    setDetailVehicle(null);
                    onRentVehicle(model);
                  }}
                  className="rounded-lg bg-white px-5 py-2.5 text-xs font-semibold text-[#050507] transition-colors hover:bg-zinc-200"
                >
                  Rent This Vehicle
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
