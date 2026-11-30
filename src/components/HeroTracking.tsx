import { useState, FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Info,
  Phone,
  Plane,
  Search,
  Ship,
  TrainFront,
} from 'lucide-react';
import { COMPANY_STATS, CONTACT_INFO } from '../data/freightbrokerData';

interface HeroTrackingProps {
  onPrefillCallback: (prefill: { service?: string; message?: string }) => void;
}

export default function HeroTracking({ onPrefillCallback }: HeroTrackingProps) {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [trackingSubmitted, setTrackingSubmitted] = useState<string | null>(null);
  const [inputError, setInputError] = useState('');

  const handleTrackingSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = trackingNumber.trim();
    if (!trimmed) {
      setInputError('Please enter your Freightbroker shipment or bill of lading reference.');
      setTrackingSubmitted(null);
      return;
    }
    setInputError('');
    setTrackingSubmitted(trimmed);
  };

  const handleRequestStatusCallback = () => {
    const refText = trackingSubmitted || trackingNumber.trim();
    onPrefillCallback({
      message: refText
        ? `Please provide a status update for shipment reference: ${refText}.`
        : 'Please provide a shipment status update for my active Freightbroker order.',
    });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#0E1E4E] via-[#0B173D] to-[#08122E] text-white"
    >
      {/* Subtle architectural gradient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-blue-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 -left-24 w-[420px] h-[420px] rounded-full bg-amber-500/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-16 lg:pt-24 lg:pb-20">
        {/* SECTION 2: Hero Left + Shipment Tracking Card Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 xl:col-span-7">
            <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-amber-400 mb-4">
              Freightbroker Global Logistics
            </p>

            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.08] text-white max-w-xl">
              Ship{' '}
              <span className="bg-gradient-to-r from-[#60A5FA] via-[#93C5FD] to-[#F59E0B] bg-clip-text text-transparent">
                Anywhere,
              </span>{' '}
              Anytime
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              Fast, reliable shipping and logistics services worldwide. From freight forwarding to
              last-mile delivery, we move your business forward.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 font-semibold text-sm sm:text-base shadow-lg shadow-amber-500/20 transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <span>Get In Touch</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-white/25 bg-white/5 hover:bg-white/10 hover:border-white/40 text-white font-semibold text-sm sm:text-base transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
              >
                Explore Services
              </a>
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs sm:text-sm text-slate-300">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>Air &amp; Ocean Forwarding</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>Rail &amp; Road Haulage</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>Warehousing &amp; Customs</span>
              </span>
            </div>
          </div>

          {/* Right Column: Shipment Tracking Interface */}
          <div className="lg:col-span-6 xl:col-span-5">
            <div className="rounded-2xl bg-white/[0.06] border border-white/15 backdrop-blur-md p-6 sm:p-8 shadow-2xl">
              <div className="mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Track Your Shipment
                </h2>
                <p className="mt-1.5 text-sm text-slate-300">
                  Enter your Freightbroker reference or waybill number to check dispatch options.
                </p>
              </div>

              <form onSubmit={handleTrackingSubmit} noValidate className="space-y-4">
                <div>
                  <label htmlFor="hero-tracking-input" className="sr-only">
                    Shipment reference or tracking number
                  </label>
                  <div className="relative">
                    <input
                      id="hero-tracking-input"
                      type="text"
                      value={trackingNumber}
                      onChange={(e) => {
                        setTrackingNumber(e.target.value);
                        if (inputError) setInputError('');
                      }}
                      placeholder="Enter reference number (e.g., FB-2026-4810)"
                      className="w-full rounded-xl bg-[#091432]/85 border border-white/15 pl-4 pr-11 py-3.5 text-sm sm:text-base text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30 transition-colors"
                    />
                    <Search
                      className="w-4 h-4 text-slate-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                  {inputError && (
                    <p role="alert" className="mt-2 text-xs text-amber-300">
                      {inputError}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm sm:text-base transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
                >
                  Track Shipment
                </button>
              </form>

              {/* Honest, non-fabricated tracking status disclosure */}
              {trackingSubmitted && (
                <div
                  role="status"
                  className="mt-5 rounded-xl bg-[#0A1638] border border-blue-400/30 p-4 text-sm text-slate-200 space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">
                        Live online tracking is not connected for{' '}
                        <span className="font-mono text-amber-300">{trackingSubmitted}</span>
                      </p>
                      <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                        For verified carrier milestones and delivery windows, contact our dispatch
                        desk directly or request a status callback.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={handleRequestStatusCallback}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 font-semibold text-xs transition-colors cursor-pointer"
                    >
                      <span>Request Status Callback</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/20 hover:bg-white/10 text-white font-medium text-xs transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-blue-300" aria-hidden="true" />
                      <span>{CONTACT_INFO.phone}</span>
                    </a>
                  </div>
                </div>
              )}

              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-center gap-6 sm:gap-8 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Plane className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                  <span>Air Freight</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <TrainFront className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                  <span>Rail &amp; Road</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Ship className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                  <span>Ship Freight</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 3: Horizontal Company Statistics */}
        <div id="about" className="mt-16 lg:mt-20 pt-12 border-t border-white/10 scroll-mt-24">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {COMPANY_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-white tracking-tight tabular-nums leading-none">
                  {stat.value}
                  {stat.unit && (
                    <span className="text-xl sm:text-2xl font-bold text-amber-400 ml-1">
                      {stat.unit}
                    </span>
                  )}
                </div>
                <p className="mt-2.5 text-sm sm:text-base font-semibold text-slate-200">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-slate-400 max-w-[230px] mx-auto leading-relaxed hidden sm:block">
                  {stat.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
