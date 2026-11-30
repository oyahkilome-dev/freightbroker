import {
  ArrowRight,
  CreditCard,
  ShieldCheck,
  Truck,
  Warehouse,
} from 'lucide-react';
import { BENEFITS } from '../data/freightbrokerData';

function BenefitIcon({ id }: { id: string }) {
  switch (id) {
    case 'warehouse-storage':
      return <Warehouse className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />;
    case 'security-cargo':
      return <ShieldCheck className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />;
    case 'easy-payment':
      return <CreditCard className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />;
    default:
      return <Truck className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />;
  }
}

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="bg-[#F8FAFC] py-20 lg:py-28 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Freightbroker Benefits */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-widest uppercase text-amber-600 mb-3">
              Why Choose Us
            </p>
            <h2
              id="why-choose-us-heading"
              className="text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-slate-900"
            >
              Shipping Made{' '}
              <span className="bg-gradient-to-r from-[#2563EB] to-[#F59E0B] bg-clip-text text-transparent">
                Simple
              </span>
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-xl">
              For more than four decades, Freightbroker Logistics&apos; freight forwarding
              services have helped manufacturers, importers, and retailers coordinate dependable
              shipping across every corridor.
            </p>

            <div className="mt-8 space-y-6">
              {BENEFITS.map((benefit) => (
                <div key={benefit.id} className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-100/80 flex items-center justify-center shrink-0 mt-0.5">
                    <BenefitIcon id={benefit.id} />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm sm:text-base shadow-md shadow-blue-600/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span>Speak With A Broker</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Royal-Blue Logistics Network Dashboard Illustration */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl bg-gradient-to-br from-[#2563EB] via-[#1D4ED8] to-[#172554] p-6 sm:p-8 shadow-2xl shadow-blue-950/20 text-white">
              {/* Top Route Map Visualization */}
              <div className="rounded-2xl bg-[#102463]/75 border border-white/15 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                      Freightbroker Network Overview
                    </p>
                    <p className="text-sm font-medium text-white/90 mt-0.5">
                      Air, Ocean, Rail &amp; Warehousing Coordination
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-amber-300 whitespace-nowrap">
                    Harbor City Hub
                  </span>
                </div>

                {/* Custom SVG Freight Route Visualization */}
                <div className="relative w-full h-44 sm:h-48 rounded-xl bg-[#0B1B4A]/70 border border-white/10 overflow-hidden px-3 py-2">
                  <svg
                    viewBox="0 0 460 175"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-full"
                    role="img"
                    aria-label="Illustration of Freightbroker multi-modal shipping routes across port, rail, air, and warehouse hubs"
                  >
                    {/* Subtle reference grid lines */}
                    <line x1="20" y1="45" x2="440" y2="45" stroke="rgba(255,255,255,0.07)" strokeDasharray="3 4" />
                    <line x1="20" y1="90" x2="440" y2="90" stroke="rgba(255,255,255,0.07)" strokeDasharray="3 4" />
                    <line x1="20" y1="135" x2="440" y2="135" stroke="rgba(255,255,255,0.07)" strokeDasharray="3 4" />

                    {/* Curved Primary Freight Arc (Amber) */}
                    <path
                      d="M 55 112 Q 165 25 245 78 T 405 64"
                      stroke="#F59E0B"
                      strokeWidth="2.5"
                      strokeDasharray="5 5"
                      strokeLinecap="round"
                    />

                    {/* Curved Secondary Corridor Arc (Sky Blue) */}
                    <path
                      d="M 55 112 Q 180 142 285 104 T 405 64"
                      stroke="#60A5FA"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                      strokeLinecap="round"
                      opacity="0.8"
                    />

                    {/* Node 1: Origin Port */}
                    <circle cx="55" cy="112" r="10" fill="rgba(245,158,11,0.22)" />
                    <circle cx="55" cy="112" r="4.5" fill="#F59E0B" />
                    <text x="55" y="138" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontWeight="600">
                      Origin Port
                    </text>

                    {/* Node 2: Customs & Air Hub */}
                    <circle cx="245" cy="78" r="10" fill="rgba(96,165,250,0.25)" />
                    <circle cx="245" cy="78" r="4.5" fill="#93C5FD" />
                    <text x="245" y="60" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontWeight="600">
                      Transit Hub
                    </text>

                    {/* Node 3: Cross-Dock */}
                    <circle cx="285" cy="104" r="8" fill="rgba(96,165,250,0.2)" />
                    <circle cx="285" cy="104" r="3.5" fill="#60A5FA" />
                    <text x="285" y="128" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontWeight="500">
                      Cross-Dock
                    </text>

                    {/* Node 4: Final Delivery */}
                    <circle cx="405" cy="64" r="11" fill="rgba(245,158,11,0.24)" />
                    <circle cx="405" cy="64" r="5" fill="#F59E0B" />
                    <text x="405" y="90" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
                      Destination
                    </text>
                  </svg>
                </div>

                {/* Two Inset Metric Boxes Using Real Freightbroker Data */}
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="rounded-xl bg-white/10 border border-white/15 px-4 py-3.5">
                    <p className="text-xs text-blue-100">Kilometer Travel Weekly</p>
                    <p className="mt-1 text-xl sm:text-2xl font-extrabold text-white tabular-nums">
                      70,102 <span className="text-sm font-semibold text-amber-300">km</span>
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/10 border border-white/15 px-4 py-3.5">
                    <p className="text-xs text-blue-100">Projects Done</p>
                    <p className="mt-1 text-xl sm:text-2xl font-extrabold text-white tabular-nums">
                      20,254
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Summary Strip Inside Blue Card (Real Freightbroker Figures Only) */}
              <div className="mt-6 grid grid-cols-3 gap-4 text-center pt-1">
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold text-white tabular-nums">
                    9,123
                  </p>
                  <p className="text-xs text-blue-100 mt-0.5">Team Members</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold text-white tabular-nums">
                    1,254
                  </p>
                  <p className="text-xs text-blue-100 mt-0.5">Worldwide Clients</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold text-white tabular-nums">
                    4
                  </p>
                  <p className="text-xs text-blue-100 mt-0.5">Core Services</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
