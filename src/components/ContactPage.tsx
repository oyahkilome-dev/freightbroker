import { useState, useEffect, FormEvent } from 'react';
import {
  Check,
  ChevronRight,
  Copy,
  ExternalLink,
  Info,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/freightbrokerData';
import { CallbackPrefill } from './CallbackAndNews';

interface ContactPageProps {
  onNavigateHome: () => void;
  prefill: CallbackPrefill | null;
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface ValidatedMessage {
  name: string;
  email: string;
  message: string;
}

const OFFICE_COORDS = {
  lat: 33.79,
  lng: -118.285,
  mapsUrl: 'https://www.openstreetmap.org/?mlat=33.7900&mlon=-118.2850#map=14/33.7900/-118.2850',
  embedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=-118.3100%2C33.7750%2C-118.2600%2C33.8050&layer=mapnik&marker=33.7900%2C-118.2850',
};

export default function ContactPage({ onNavigateHome, prefill }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [validated, setValidated] = useState<ValidatedMessage | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.message) {
      setMessage(prefill.message);
    }
    setValidated(null);
    setErrors({});
  }, [prefill]);

  const validateFields = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter your name.';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address (for example, name@company.com).';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const fieldErrors = validateFields();
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      setValidated(null);
      return;
    }

    setErrors({});
    setCopied(false);
    setValidated({
      name: name.trim(),
      email: email.trim(),
      message: message.trim() || '(No message body entered)',
    });
  };

  const buildMessageText = (data: ValidatedMessage) =>
    [`Name: ${data.name}`, `Email: ${data.email}`, '', 'Message:', data.message].join('\n');

  const getMailtoUrl = (data: ValidatedMessage) => {
    const subject = encodeURIComponent(`Freightbroker Contact Inquiry from ${data.name}`);
    const body = encodeURIComponent(buildMessageText(data));
    return `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleCopy = async () => {
    if (!validated) return;
    try {
      await navigator.clipboard.writeText(buildMessageText(validated));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-white text-slate-900">
      {/* 1. LOCATION & INTERACTIVE MAP SECTION */}
      <section aria-labelledby="contact-location-heading" className="bg-[#0B173D] text-white">
        {/* Compact Dark Navy Header Strip */}
        <div className="relative overflow-hidden border-b border-white/10">
          <img
            src="/assets/freightbroker/breadcrumb-bg.jpg"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#08122E]/92 via-[#0E1E4E]/88 to-[#0B173D]/84"
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
            <nav aria-label="Breadcrumb" className="mb-4">
              <ol className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300">
                <li>
                  <button
                    type="button"
                    onClick={onNavigateHome}
                    className="hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
                  >
                    Home
                  </button>
                </li>
                <li aria-hidden="true" className="text-slate-400">
                  <ChevronRight className="w-3.5 h-3.5" />
                </li>
                <li aria-current="page" className="text-amber-400 font-semibold">
                  Contacts
                </li>
              </ol>
            </nav>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h1
                  id="contact-location-heading"
                  className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white"
                >
                  Contact{' '}
                  <span className="bg-gradient-to-r from-[#60A5FA] via-[#93C5FD] to-[#F59E0B] bg-clip-text text-transparent">
                    Freightbroker
                  </span>
                </h1>
                <p className="mt-3 text-base sm:text-lg text-slate-200 inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                  <span>{CONTACT_INFO.address}</span>
                </p>
              </div>

              <a
                href={OFFICE_COORDS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 font-semibold text-sm shadow-lg shadow-amber-500/20 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <span>Open in Maps</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Responsive Interactive OpenStreetMap Embed */}
        <div className="bg-[#F8FAFC] py-10 sm:py-12 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-lg shadow-slate-200/60">
              <div className="w-full h-[320px] sm:h-[400px] lg:h-[440px] bg-slate-100">
                <iframe
                  title="Freightbroker Office Location — 120 Freightway Avenue, Harbor City"
                  src={OFFICE_COORDS.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>

              <div className="px-5 py-4 sm:px-7 bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-slate-700">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  <span className="inline-flex items-center gap-2 font-bold text-slate-900">
                    <MapPin className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                    <span>{CONTACT_INFO.address}</span>
                  </span>
                  <span aria-hidden="true" className="text-slate-300 hidden sm:inline">
                    ·
                  </span>
                  <span className="text-xs text-slate-500 tabular-nums">
                    33.7900° N, 118.2850° W
                  </span>
                </div>

                <a
                  href={OFFICE_COORDS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CONTACT INFORMATION SECTION */}
      <section
        aria-labelledby="contact-details-heading"
        className="bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#2563EB] mb-3">
              Information
            </p>
            <h2
              id="contact-details-heading"
              className="text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-slate-900"
            >
              Contact{' '}
              <span className="bg-gradient-to-r from-[#2563EB] to-[#F59E0B] bg-clip-text text-transparent">
                Details
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              Call, email or visit our office: we answer quote requests within one working day.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Card 1: Address */}
            <div className="flex flex-col h-full rounded-2xl bg-white border border-slate-200 p-7 sm:p-8 shadow-sm transition-all duration-200 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-200/60">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-5 shrink-0">
                <MapPin className="w-6 h-6 text-[#2563EB]" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Address</h3>
              <p className="mt-2 text-base text-slate-600 leading-relaxed">
                {CONTACT_INFO.address}
              </p>
              <div className="mt-auto pt-5">
                <a
                  href={OFFICE_COORDS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Card 2: Phone Number */}
            <a
              href={CONTACT_INFO.phoneHref}
              className="group flex flex-col h-full rounded-2xl bg-white border border-slate-200 p-7 sm:p-8 shadow-sm transition-all duration-200 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-200/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center mb-5 shrink-0">
                <Phone className="w-6 h-6 text-amber-600" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Phone Number</h3>
              <p className="mt-2 text-base font-semibold text-slate-700 group-hover:text-[#2563EB] transition-colors tabular-nums">
                {CONTACT_INFO.phone}
              </p>
              <span className="mt-auto pt-5 text-sm font-semibold text-[#2563EB]">
                Call Freightbroker
              </span>
            </a>

            {/* Card 3: Email Address */}
            <a
              href={CONTACT_INFO.emailHref}
              className="group flex flex-col h-full rounded-2xl bg-white border border-slate-200 p-7 sm:p-8 shadow-sm transition-all duration-200 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-200/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-5 shrink-0">
                <Mail className="w-6 h-6 text-[#2563EB]" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Email Address</h3>
              <p className="mt-2 text-base font-semibold text-slate-700 group-hover:text-[#2563EB] transition-colors break-all">
                {CONTACT_INFO.email}
              </p>
              <span className="mt-auto pt-5 text-sm font-semibold text-[#2563EB]">
                Send an Email
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* 3. CONTACT FORM SECTION */}
      <section
        id="contact-form"
        aria-labelledby="contact-form-heading"
        className="bg-[#F8FAFC] py-20 lg:py-24 border-t border-slate-100 scroll-mt-20"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-amber-600 mb-3">
              Get a Quote
            </p>
            <h2
              id="contact-form-heading"
              className="text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-slate-900"
            >
              Get In{' '}
              <span className="bg-gradient-to-r from-[#2563EB] to-[#F59E0B] bg-clip-text text-transparent">
                Touch
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              Call, email or visit our office: we answer quote requests within one working day.
            </p>
          </div>

          <div className="mt-12 rounded-2xl bg-white border border-slate-200 shadow-xl shadow-slate-200/50 p-6 sm:p-10">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Field 1: Name */}
                <div>
                  <label
                    htmlFor="contact-page-name"
                    className="block text-sm font-semibold text-slate-800 mb-2"
                  >
                    Name <span className="text-amber-600">*</span>
                  </label>
                  <input
                    id="contact-page-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your Name"
                    className={`w-full rounded-xl border bg-white px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
                      errors.name
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                        : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-500/20'
                    }`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Field 2: Email address */}
                <div>
                  <label
                    htmlFor="contact-page-email"
                    className="block text-sm font-semibold text-slate-800 mb-2"
                  >
                    Email address <span className="text-amber-600">*</span>
                  </label>
                  <input
                    id="contact-page-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@company.com"
                    className={`w-full rounded-xl border bg-white px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
                      errors.email
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                        : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-500/20'
                    }`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Field 3: Message */}
              <div>
                <label
                  htmlFor="contact-page-message"
                  className="block text-sm font-semibold text-slate-800 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-page-message"
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your shipment, route, or quote request..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20 resize-y"
                />
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm sm:text-base shadow-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>

                <p className="text-xs text-slate-500">
                  Required fields are marked with <span className="text-amber-600 font-semibold">*</span>
                </p>
              </div>
            </form>

            {/* Honest Backend Requirement Disclosure — Never Fakes a Submitted Confirmation */}
            {validated && (
              <div
                role="status"
                className="mt-7 rounded-xl bg-[#F8FAFC] border border-blue-200 p-5 sm:p-6 space-y-4"
              >
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-sm text-slate-700">
                    <p className="font-bold text-slate-900">
                      Backend Integration Required — Message Not Yet Transmitted
                    </p>
                    <p className="mt-1 leading-relaxed">
                      Your details passed validation, but this frontend preview does not have a
                      connected server-side mail backend yet. Connect a backend form handler to
                      submit automatically, or reach Freightbroker right now using the options
                      below:
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={getMailtoUrl(validated)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Open Email Draft ({CONTACT_INFO.email})</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-slate-500" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm transition-colors"
                  >
                    <Phone className="w-4 h-4 text-amber-600" aria-hidden="true" />
                    <span>{CONTACT_INFO.phone}</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
