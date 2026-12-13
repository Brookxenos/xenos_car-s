import React, {useEffect, useState} from 'react';
import {Check, CheckCircle2, Copy, Mail, Phone} from 'lucide-react';
import {CONTACT_INFO, SERVICES, VEHICLES, type InquiryMode} from '../data/xenosData';
import {XBrandIcon} from './XenosLogo';

interface ContactSectionProps {
  inquiryMode: InquiryMode;
  onModeChange: (mode: InquiryMode) => void;
  preselectedSubject: string;
}

const MODE_LABELS: {id: InquiryMode; label: string}[] = [
  {id: 'rent', label: 'Rent a Car'},
  {id: 'buy', label: 'Ask About Buying'},
  {id: 'repair', label: 'Book Repair'},
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  inquiryMode,
  onModeChange,
  preselectedSubject,
}) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState(VEHICLES[0].name);
  const [selectedService, setSelectedService] = useState(SERVICES[0].title);
  const [customerVehicle, setCustomerVehicle] = useState('');
  const [buyOption, setBuyOption] = useState('Lease / Financing Quote');
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [countryCode, setCountryCode] = useState('+1');
  const [phone, setPhone] = useState('');
  const [comment, setComment] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<'x' | 'email' | null>(null);

  useEffect(() => {
    if (!preselectedSubject) return;
    const matchedVehicle = VEHICLES.find((v) =>
      v.name.toLowerCase().includes(preselectedSubject.toLowerCase())
    );
    if (matchedVehicle) {
      setSelectedVehicle(matchedVehicle.name);
      setSubmittedRef(null);
      return;
    }
    const matchedService = SERVICES.find((s) =>
      s.title.toLowerCase().includes(preselectedSubject.toLowerCase())
    );
    if (matchedService) {
      setSelectedService(matchedService.title);
      setSubmittedRef(null);
    }
  }, [preselectedSubject]);

  const activeVehicleObj = VEHICLES.find((v) => v.name === selectedVehicle) ?? VEHICLES[0];

  const handleCopy = async (key: 'x' | 'email', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard blocked in restricted context; link remains clickable
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!firstName.trim() || !lastName.trim()) {
      setErrorMsg('Please enter your first and last name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg('Please provide a valid email address.');
      return;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) {
      setErrorMsg('Please enter a valid contact phone number.');
      return;
    }

    if (inquiryMode === 'rent' && pickupDate && returnDate && returnDate < pickupDate) {
      setErrorMsg('Return date must be on or after the pickup date.');
      return;
    }

    if (inquiryMode === 'repair' && !customerVehicle.trim()) {
      setErrorMsg('Please enter your vehicle make, model, and year for repair scheduling.');
      return;
    }

    const refCode = `XNS-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refCode);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setCustomerVehicle('');
    setPickupDate('');
    setReturnDate('');
    setComment('');
    setErrorMsg('');
  };

  const summaryTopic =
    inquiryMode === 'repair'
      ? `${selectedService} (${customerVehicle || 'Customer Vehicle'})`
      : inquiryMode === 'buy'
      ? `${selectedVehicle} — ${buyOption}`
      : `Rental: ${selectedVehicle}`;

  return (
    <section id="contact" className="relative border-t border-white/[0.06] bg-[#050507] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0B0C10]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Direct X & Email Channels */}
            <div className="flex flex-col justify-between border-b border-white/[0.08] p-8 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r">
              <div>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-white">
                  Contact Us
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  Rent a car, ask about buying or leasing terms, or book repair and maintenance.
                  Connect with XENOS directly via X or email.
                </p>

                <div className="mt-8 space-y-5">
                  {/* X (Twitter) */}
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#07080B] p-4">
                    <a
                      href={CONTACT_INFO.xUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-w-0 items-center gap-3.5 group"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-white transition-colors group-hover:bg-white group-hover:text-[#050507]">
                        <XBrandIcon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-xs text-zinc-400">X (Twitter)</span>
                        <span className="block truncate text-sm font-medium text-white group-hover:underline">
                          {CONTACT_INFO.xHandle}
                        </span>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('x', CONTACT_INFO.xHandle)}
                      aria-label="Copy X handle"
                      className="inline-flex h-9 items-center gap-1.5 rounded-md border border-white/10 px-2.5 text-xs text-zinc-300 transition-colors hover:border-white/25 hover:text-white shrink-0"
                    >
                      {copiedKey === 'x' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-white" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Email */}
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#07080B] p-4">
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="flex min-w-0 items-center gap-3.5 group"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-white transition-colors group-hover:bg-white group-hover:text-[#050507]">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-xs text-zinc-400">Email</span>
                        <span className="block truncate text-sm font-medium text-white group-hover:underline">
                          {CONTACT_INFO.email}
                        </span>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', CONTACT_INFO.email)}
                      aria-label="Copy email address"
                      className="inline-flex h-9 items-center gap-1.5 rounded-md border border-white/10 px-2.5 text-xs text-zinc-300 transition-colors hover:border-white/25 hover:text-white shrink-0"
                    >
                      {copiedKey === 'email' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-white" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center gap-3.5 px-1 pt-1">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="block text-xs text-zinc-400">Concierge &amp; Service Desk</span>
                      <span className="font-mono text-sm text-zinc-200 tabular-nums">
                        {CONTACT_INFO.phone}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 border-t border-white/[0.08] pt-6 text-xs text-zinc-500">
                Showrooms &amp; Service Centers:{' '}
                <span className="text-zinc-300">{CONTACT_INFO.locations}</span>
              </div>
            </div>

            {/* Right Column: Interactive Booking & Inquiry Hub */}
            <div className="p-8 sm:p-10 lg:col-span-7">
              {submittedRef ? (
                <div className="flex h-full flex-col items-start justify-center py-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-white">
                    Request Confirmed
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-300">
                    Thank you, {firstName}. Our XENOS team has logged your request for{' '}
                    <span className="text-white">{summaryTopic}</span> and will reply to{' '}
                    <span className="text-white">{email}</span>.
                  </p>
                  <div className="mt-5 rounded-lg border border-white/10 bg-[#07080B] px-4 py-3 text-xs text-zinc-400">
                    Reference Code:{' '}
                    <span className="font-mono font-semibold text-white tabular-nums">
                      {submittedRef}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 rounded-lg border border-white/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#050507] transition-colors hover:bg-zinc-200"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white">
                        Reserve, Inquire, or Book Service
                      </h3>
                      <p className="mt-1 text-xs text-zinc-400">
                        Select what you need and complete your details below.
                      </p>
                    </div>
                  </div>

                  {/* Mode Switcher: Rent / Buy / Repair */}
                  <div
                    className="grid grid-cols-3 gap-1 rounded-xl border border-white/10 bg-[#07080B] p-1"
                    role="tablist"
                    aria-label="Inquiry type"
                  >
                    {MODE_LABELS.map((tab) => {
                      const active = inquiryMode === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => {
                            onModeChange(tab.id);
                            setErrorMsg('');
                          }}
                          className={`rounded-lg px-2 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                            active
                              ? 'bg-white text-[#050507] font-semibold'
                              : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Mode-specific fields */}
                  {inquiryMode !== 'repair' ? (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className={inquiryMode === 'buy' ? 'sm:col-span-1' : 'sm:col-span-2'}>
                        <label htmlFor="xenos-vehicle" className="block text-xs font-medium text-zinc-300">
                          Select Vehicle <span className="text-zinc-500">*</span>
                        </label>
                        <select
                          id="xenos-vehicle"
                          value={selectedVehicle}
                          onChange={(e) => setSelectedVehicle(e.target.value)}
                          className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#07080B] px-3.5 py-2.5 text-sm text-white focus:border-white/40 focus:outline-none"
                        >
                          {VEHICLES.map((v) => (
                            <option key={v.id} value={v.name} className="bg-[#0B0C10] text-white">
                              {v.name} ({inquiryMode === 'rent' ? `$${v.dailyRate}/day` : v.purchaseHeadline})
                            </option>
                          ))}
                        </select>
                      </div>

                      {inquiryMode === 'buy' ? (
                        <div>
                          <label htmlFor="xenos-buy-option" className="block text-xs font-medium text-zinc-300">
                            Purchase Inquiry Type
                          </label>
                          <select
                            id="xenos-buy-option"
                            value={buyOption}
                            onChange={(e) => setBuyOption(e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#07080B] px-3.5 py-2.5 text-sm text-white focus:border-white/40 focus:outline-none"
                          >
                            <option value="Lease / Financing Quote" className="bg-[#0B0C10]">
                              Lease / Financing Quote
                            </option>
                            <option value="Direct Cash Purchase" className="bg-[#0B0C10]">
                              Direct Cash Purchase
                            </option>
                            <option value="Private Test Drive & Trade-In" className="bg-[#0B0C10]">
                              Private Test Drive &amp; Trade-In
                            </option>
                          </select>
                        </div>
                      ) : (
                        <>
                          <div>
                            <label htmlFor="xenos-pickup" className="block text-xs font-medium text-zinc-300">
                              Pickup Date
                            </label>
                            <input
                              id="xenos-pickup"
                              type="date"
                              value={pickupDate}
                              onChange={(e) => setPickupDate(e.target.value)}
                              className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#07080B] px-3.5 py-2.5 text-sm text-white focus:border-white/40 focus:outline-none"
                            />
                          </div>
                          <div>
                            <label htmlFor="xenos-return" className="block text-xs font-medium text-zinc-300">
                              Return Date
                            </label>
                            <input
                              id="xenos-return"
                              type="date"
                              value={returnDate}
                              onChange={(e) => setReturnDate(e.target.value)}
                              className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#07080B] px-3.5 py-2.5 text-sm text-white focus:border-white/40 focus:outline-none"
                            />
                          </div>
                        </>
                      )}

                      {inquiryMode === 'buy' && (
                        <div className="sm:col-span-2 rounded-lg border border-white/[0.08] bg-[#07080B] px-4 py-2.5 text-xs text-zinc-400">
                          Current Offer:{' '}
                          <span className="font-medium text-zinc-200">
                            {activeVehicleObj.purchaseHeadline} — {activeVehicleObj.purchaseTerms}
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="xenos-service" className="block text-xs font-medium text-zinc-300">
                          Repair / Maintenance Service <span className="text-zinc-500">*</span>
                        </label>
                        <select
                          id="xenos-service"
                          value={selectedService}
                          onChange={(e) => setSelectedService(e.target.value)}
                          className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#07080B] px-3.5 py-2.5 text-sm text-white focus:border-white/40 focus:outline-none"
                        >
                          {SERVICES.map((s) => (
                            <option key={s.id} value={s.title} className="bg-[#0B0C10] text-white">
                              {s.title}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="xenos-your-car" className="block text-xs font-medium text-zinc-300">
                          Your Vehicle (Year, Make, Model) <span className="text-zinc-500">*</span>
                        </label>
                        <input
                          id="xenos-your-car"
                          type="text"
                          value={customerVehicle}
                          onChange={(e) => setCustomerVehicle(e.target.value)}
                          placeholder="e.g., 2024 BMW X3"
                          className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#07080B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-white/40 focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="xenos-dropoff" className="block text-xs font-medium text-zinc-300">
                          Preferred Service Date
                        </label>
                        <input
                          id="xenos-dropoff"
                          type="date"
                          value={pickupDate}
                          onChange={(e) => setPickupDate(e.target.value)}
                          className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#07080B] px-3.5 py-2.5 text-sm text-white focus:border-white/40 focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {/* Common Customer Contact Fields */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="xenos-first-name" className="block text-xs font-medium text-zinc-300">
                        First Name <span className="text-zinc-500">*</span>
                      </label>
                      <input
                        id="xenos-first-name"
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Alex"
                        className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#07080B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-white/40 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="xenos-last-name" className="block text-xs font-medium text-zinc-300">
                        Last Name <span className="text-zinc-500">*</span>
                      </label>
                      <input
                        id="xenos-last-name"
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Mercer"
                        className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#07080B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-white/40 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="xenos-email" className="block text-xs font-medium text-zinc-300">
                        Email <span className="text-zinc-500">*</span>
                      </label>
                      <input
                        id="xenos-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#07080B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-white/40 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="xenos-phone" className="block text-xs font-medium text-zinc-300">
                        Phone <span className="text-zinc-500">*</span>
                      </label>
                      <div className="mt-1.5 flex gap-2">
                        <select
                          aria-label="Country dialing code"
                          value={countryCode}
                          onChange={(e) => setCountryCode(e.target.value)}
                          className="rounded-lg border border-white/12 bg-[#07080B] px-2.5 py-2.5 font-mono text-sm text-zinc-200 focus:border-white/40 focus:outline-none"
                        >
                          <option value="+1">+1</option>
                          <option value="+44">+44</option>
                          <option value="+41">+41</option>
                          <option value="+971">+971</option>
                        </select>
                        <input
                          id="xenos-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="Phone Number"
                          className="w-full rounded-lg border border-white/12 bg-[#07080B] px-3.5 py-2.5 font-mono text-sm text-white placeholder:font-sans placeholder:text-zinc-600 focus:border-white/40 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="xenos-comment" className="block text-xs font-medium text-zinc-300">
                      Notes
                    </label>
                    <textarea
                      id="xenos-comment"
                      rows={2}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder={
                        inquiryMode === 'repair'
                          ? 'Describe symptoms, warning lights, or routine maintenance needed...'
                          : inquiryMode === 'buy'
                          ? 'Preferred trim, trade-in vehicle, or financing questions...'
                          : 'Delivery location, mileage needs, or special requests...'
                      }
                      className="mt-1.5 w-full resize-none rounded-lg border border-white/12 bg-[#07080B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-white/40 focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs font-medium text-red-400">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-lg border border-white/20 bg-white px-6 py-3 text-xs font-semibold text-[#050507] transition-all duration-150 hover:bg-zinc-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    {inquiryMode === 'rent'
                      ? 'Confirm Rental Request'
                      : inquiryMode === 'buy'
                      ? 'Send Purchase Inquiry'
                      : 'Book Repair & Maintenance'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
