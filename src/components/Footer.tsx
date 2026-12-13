import React from 'react';
import {Mail} from 'lucide-react';
import {CONTACT_INFO} from '../data/xenosData';
import {XBrandIcon, XenosLockup} from './XenosLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/[0.08] bg-[#040406] py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <XenosLockup size="md" />
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-zinc-400">
              View luxury SUVs, electric crossovers, and trucks—available for flexible daily
              rental, transparent purchase or lease inquiries, and certified repair &amp;
              maintenance.
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-zinc-200">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-xs text-zinc-400">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#fleet" className="hover:text-white transition-colors">
                  Luxury Cars &amp; Rentals
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Repair &amp; Maintenance
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact &amp; Inquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Official X & Email Contact */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold text-zinc-200">Direct Contact</h3>
            <ul className="mt-4 space-y-3 text-xs text-zinc-400">
              <li>
                <a
                  href={CONTACT_INFO.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-zinc-300 hover:text-white transition-colors"
                >
                  <XBrandIcon className="h-3.5 w-3.5" />
                  <span>{CONTACT_INFO.xHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center gap-2.5 text-zinc-300 hover:text-white transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
              <li className="font-mono text-zinc-400 tabular-nums">{CONTACT_INFO.phone}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} XENOS Automotive. All rights reserved.</p>
          <p>{CONTACT_INFO.locations}</p>
        </div>
      </div>
    </footer>
  );
};
