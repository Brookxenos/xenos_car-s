import React from 'react';
import {ArrowDownRight} from 'lucide-react';
import {HERO_IMAGE} from '../data/xenosData';
import {XenosEmblem} from './XenosLogo';

interface HeroSectionProps {
  onExploreClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({onExploreClick}) => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#050507] pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      {/* Subtle architectural X-geometry studio beams */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06)_0%,rgba(5,5,7,0)_70%)]" />
        <svg
          className="absolute left-1/2 top-10 h-[540px] w-[1100px] -translate-x-1/2 opacity-[0.07]"
          viewBox="0 0 1100 540"
          fill="none"
        >
          <line x1="180" y1="0" x2="920" y2="540" stroke="#FFFFFF" strokeWidth="1" />
          <line x1="920" y1="0" x2="180" y2="540" stroke="#FFFFFF" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="mb-5 flex items-center gap-3">
            <XenosEmblem size={28} />
            <span className="font-display text-xs font-medium tracking-[0.28em] text-zinc-400 uppercase">
              XENOS Automotive Atelier
            </span>
          </div>

          <h1
            className="font-display font-semibold tracking-tight text-white [text-wrap:balance]"
            style={{fontSize: 'clamp(2.35rem, 4.6vw, 4.1rem)', lineHeight: 1.08}}
          >
            &ldquo;Selling Cars, Building Trust&rdquo;
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            At XENOS, every vehicle is engineered and curated around enduring reliability. Whether
            acquiring your flagship electric hypercar or booking a precision fleet experience, our
            process is transparent from first mile to handover.
          </p>

          <div className="mt-8">
            <button
              type="button"
              onClick={onExploreClick}
              className="group inline-flex items-center gap-2.5 rounded-lg border border-white/15 bg-white/[0.08] px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-150 hover:border-white/35 hover:bg-white hover:text-[#050507] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Explore Fleet</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Dramatic Studio Silhouette Showcase */}
        <div className="relative mx-auto mt-10 max-w-5xl">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#050507]">
            <img
              src={HERO_IMAGE}
              alt="XENOS matte obsidian electric hypercar front studio silhouette"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
            {/* Measured vignette scrims blending car into pure obsidian */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-[#050507]/70"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050507]/85 via-transparent to-[#050507]/85"
            />
          </div>

          {/* Clean unboxed tabular-numeral spec strip */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-zinc-400 sm:text-sm">
            <span className="font-mono tabular-nums text-zinc-200">0–60 mph 1.9 s</span>
            <span aria-hidden="true" className="text-zinc-600">·</span>
            <span className="font-mono tabular-nums text-zinc-200">1,020 hp Tri-Motor</span>
            <span aria-hidden="true" className="text-zinc-600">·</span>
            <span className="font-mono tabular-nums text-zinc-200">410 mi Range</span>
            <span aria-hidden="true" className="text-zinc-600">·</span>
            <span>Private Concierge Delivery</span>
          </div>
        </div>
      </div>
    </section>
  );
};
