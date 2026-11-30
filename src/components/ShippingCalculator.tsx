import { useState, FormEvent } from 'react';
import { ArrowRight, Info, Phone, Shield } from 'lucide-react';
import { CONTACT_INFO } from '../data/freightbrokerData';

interface ShippingCalculatorProps {
  onPrefillCallback: (prefill: { service?: string; message?: string }) => void;
}

interface SpecSummary {
  origin: string;
  destination: string;
  weight: string;
  length: string;
  width: string;
  height: string;
  volumeCbm: string | null;
  insurance: boolean;
}

export default function ShippingCalculator({ onPrefillCallback }: ShippingCalculatorProps) {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [weight, setWeight] = useState('');
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [insurance, setInsurance] = useState(false);
  const [error, setError] = useState('');
  const [summary, setSummary] = useState<SpecSummary | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!origin.trim() || !destination.trim()) {
      setError('Please enter both an origin and destination city or port.');
      setSummary(null);
      return;
    }

    const w = parseFloat(weight);
    if (!weight || isNaN(w) || w <= 0) {
      setError('Please enter a valid shipment weight greater than 0 kg.');
      setSummary(null);
      return;
    }

    setError('');
    const l = parseFloat(length);
    const wi = parseFloat(width);
    const h = parseFloat(height);
    const hasDimensions = !isNaN(l) && l > 0 && !isNaN(wi) && wi > 0 && !isNaN(h) && h > 0;
    const volumeCbm = hasDimensions ? ((l * wi * h) / 1_000_000).toFixed(3) : null;

    setSummary({
      origin: origin.trim(),
      destination: destination.trim(),
      weight: w.toString(),
      length: hasDimensions ? l.toString() : 'Not specified',
      width: hasDimensions ? wi.toString() : 'Not specified',
      height: hasDimensions ? h.toString() : 'Not specified',
      volumeCbm,
      insurance,
    });
  };

  const handleTransferToCallback = () => {
    if (!summary) return;
    const dimLine =
      summary.volumeCbm !== null
        ? `${summary.length} × ${summary.width} × ${summary.height} cm (${summary.volumeCbm} m³)`
        : 'Dimensions to be confirmed';

    onPrefillCallback({
      message: [
        'Freight Quote Request:',
        `Origin: ${summary.origin}`,
        `Destination: ${summary.destination}`,
        `Weight: ${summary.weight} kg`,
        `Dimensions: ${dimLine}`,
        `Cargo Insurance: ${summary.insurance ? 'Requested' : 'Not requested'}`,
      ].join('\n'),
    });
  };

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-heading"
      className="bg-white py-20 lg:py-28 scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-bold tracking-widest uppercase text-amber-600 mb-3">
            Freight Quote Preparation
          </p>
          <h2
            id="calculator-heading"
            className="text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-slate-900"
          >
            Calculate Your{' '}
            <span className="bg-gradient-to-r from-[#2563EB] to-[#F59E0B] bg-clip-text text-transparent">
              Shipping Cost
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Provide your route, weight, dimensions, and insurance preference below. Our brokers
            prepare real carrier quotes based on live capacity and lane schedules.
          </p>
        </div>

        <div className="mt-12 rounded-2xl bg-white border border-slate-200 shadow-xl shadow-slate-200/50 p-6 sm:p-10">
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Row 1: Origin & Destination */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="calc-origin"
                  className="block text-sm font-semibold text-slate-800 mb-2"
                >
                  Origin
                </label>
                <input
                  id="calc-origin"
                  type="text"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  placeholder="Enter origin city or port"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="calc-destination"
                  className="block text-sm font-semibold text-slate-800 mb-2"
                >
                  Destination
                </label>
                <input
                  id="calc-destination"
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Enter destination city or port"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>

            {/* Row 2: Weight, Length, Width */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label
                  htmlFor="calc-weight"
                  className="block text-sm font-semibold text-slate-800 mb-2"
                >
                  Weight (kg)
                </label>
                <input
                  id="calc-weight"
                  type="number"
                  min="0"
                  step="0.1"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="0.0"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 tabular-nums placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="calc-length"
                  className="block text-sm font-semibold text-slate-800 mb-2"
                >
                  Length (cm)
                </label>
                <input
                  id="calc-length"
                  type="number"
                  min="0"
                  step="1"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                  placeholder="0"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 tabular-nums placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="calc-width"
                  className="block text-sm font-semibold text-slate-800 mb-2"
                >
                  Width (cm)
                </label>
                <input
                  id="calc-width"
                  type="number"
                  min="0"
                  step="1"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  placeholder="0"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 tabular-nums placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>

            {/* Row 3: Height & Insurance */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-end">
              <div>
                <label
                  htmlFor="calc-height"
                  className="block text-sm font-semibold text-slate-800 mb-2"
                >
                  Height (cm)
                </label>
                <input
                  id="calc-height"
                  type="number"
                  min="0"
                  step="1"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="0"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 tabular-nums placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="sm:col-span-2">
                <span className="block text-sm font-semibold text-slate-800 mb-2">Insurance</span>
                <label
                  htmlFor="calc-insurance"
                  className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 py-3 cursor-pointer hover:border-blue-400 transition-colors"
                >
                  <input
                    id="calc-insurance"
                    type="checkbox"
                    checked={insurance}
                    onChange={(e) => setInsurance(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
                  />
                  <Shield className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                  <span className="text-sm text-slate-700">
                    Include cargo insurance coverage in my quote request
                  </span>
                </label>
              </div>
            </div>

            {error && (
              <p role="alert" className="text-sm font-medium text-red-600">
                {error}
              </p>
            )}

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 font-semibold text-sm sm:text-base shadow-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <span>Prepare Quote Details</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <p className="text-xs text-slate-500">
                No automated rates are fabricated online. Final pricing is quoted directly by
                Freightbroker.
              </p>
            </div>
          </form>

          {/* Honest Shipment Specification Summary — No Invented Prices */}
          {summary && (
            <div
              role="status"
              className="mt-8 rounded-2xl bg-[#F8FAFC] border border-blue-200 p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Contact Freightbroker for an Official Shipping Quote
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    Online instant pricing is not connected. Because freight tariffs depend on
                    carrier schedules, commodity class, and customs requirements, send these
                    shipment details to our brokerage desk for an accurate rate.
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-slate-200 text-sm">
                <div>
                  <dt className="text-xs text-slate-500">Route</dt>
                  <dd className="font-semibold text-slate-900 mt-0.5">
                    {summary.origin} → {summary.destination}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Weight</dt>
                  <dd className="font-semibold text-slate-900 mt-0.5 tabular-nums">
                    {summary.weight} kg
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Volume / Size</dt>
                  <dd className="font-semibold text-slate-900 mt-0.5 tabular-nums">
                    {summary.volumeCbm ? `${summary.volumeCbm} m³` : 'To confirm'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Cargo Insurance</dt>
                  <dd className="font-semibold text-slate-900 mt-0.5">
                    {summary.insurance ? 'Requested' : 'Not requested'}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleTransferToCallback}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  <span>Send Details via Callback Form</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                  <span>Call {CONTACT_INFO.phone}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
