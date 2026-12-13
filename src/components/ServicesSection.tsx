import React, {useState} from 'react';
import {ArrowLeft, ArrowRight, Award, Check, ShieldCheck, Wrench, X} from 'lucide-react';
import {SERVICES, type ServiceItem} from '../data/xenosData';

interface ServicesSectionProps {
  onBookRepairService: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  repair: <Wrench className="h-5 w-5 text-white" strokeWidth={1.75} />,
  maintenance: <ShieldCheck className="h-5 w-5 text-white" strokeWidth={1.75} />,
  parts: <Award className="h-5 w-5 text-white" strokeWidth={1.75} />,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({onBookRepairService}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? SERVICES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === SERVICES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="services" className="relative border-t border-white/[0.06] bg-[#050507] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
            Car Repair &amp; Maintenance
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Book certified diagnostics, scheduled maintenance, or genuine OEM component care for
            your luxury SUV, electric crossover, or truck.
          </p>
        </div>

        {/* 3-Column Service Pillars */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {SERVICES.map((service, idx) => {
            const isActive = idx === activeIndex;
            return (
              <article
                key={service.id}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`group relative flex flex-col justify-between rounded-xl border p-7 transition-all duration-200 ${
                  isActive
                    ? 'border-white/25 bg-[#0D0F14]'
                    : 'border-white/[0.08] bg-[#090A0E] hover:border-white/15'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-lg border transition-colors ${
                        isActive
                          ? 'border-white/30 bg-white/10'
                          : 'border-white/10 bg-white/[0.04]'
                      }`}
                    >
                      {SERVICE_ICONS[service.id]}
                    </div>
                    <span className="font-mono text-xs font-medium text-zinc-500 tabular-nums">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-white [text-wrap:balance]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-7 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="text-xs font-medium text-zinc-300 hover:text-white hover:underline whitespace-nowrap shrink-0"
                  >
                    View Scope
                  </button>
                  <button
                    type="button"
                    onClick={() => onBookRepairService(service.title)}
                    className={`rounded-lg border px-4 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      isActive
                        ? 'border-white bg-white text-[#050507] hover:bg-zinc-200'
                        : 'border-white/15 bg-white/[0.05] text-zinc-200 hover:border-white/30 hover:bg-white/10'
                    }`}
                  >
                    Book Repair
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Minimal Carousel Step Controls */}
        <div className="mt-10 flex items-center justify-between">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Highlight previous service"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0B0C10] text-zinc-300 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Service pillars">
            {SERVICES.map((service, idx) => (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Select ${service.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  idx === activeIndex ? 'w-10 bg-white' : 'w-4 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Highlight next service"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0B0C10] text-zinc-300 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="relative w-full max-w-xl rounded-2xl border border-white/15 bg-[#0B0C10] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-zinc-400">
                  <span className="font-mono tabular-nums">{selectedService.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedService.turnaround}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedService.guarantee}</span>
                </div>
                <h3
                  id="service-modal-title"
                  className="mt-2 font-display text-2xl font-semibold text-white"
                >
                  {selectedService.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {selectedService.fullDescription}
            </p>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="text-xs font-medium text-zinc-400">Included Deliverables</p>
              <ul className="mt-3 space-y-2.5">
                {selectedService.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="rounded-lg border border-white/15 px-4 py-2.5 text-xs font-semibold text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = selectedService.title;
                  setSelectedService(null);
                  onBookRepairService(title);
                }}
                className="rounded-lg bg-white px-5 py-2.5 text-xs font-semibold text-[#050507] transition-colors hover:bg-zinc-200"
              >
                Book Repair &amp; Maintenance
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
