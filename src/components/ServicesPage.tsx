import { useState, useEffect, FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Copy,
  Info,
  Mail,
  MapPin,
  Phone,
  Plane,
  Quote,
  Ship,
  TrainFront,
  Warehouse,
  X,
} from 'lucide-react';
import {
  COMPANY_STATS,
  CONTACT_INFO,
  TESTIMONIALS,
  TRUSTED_PARTNERS,
} from '../data/freightbrokerData';
import {
  SERVICES_CALLBACK_OPTIONS,
  SERVICES_PAGE_ITEMS,
  ServicesPageItem,
  STAT_ICONS,
} from '../data/servicesPageData';
import { CallbackPrefill } from './CallbackAndNews';

interface ServicesPageProps {
  onNavigateHome: () => void;
  prefill: CallbackPrefill | null;
}

interface PreparedInquiry {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

function ServiceBadgeIcon({ id }: { id: string }) {
  switch (id) {
    case 'air-freight':
      return <Plane className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />;
    case 'ship-freight':
      return <Ship className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />;
    case 'railway-logistics':
      return <TrainFront className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />;
    default:
      return <Warehouse className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />;
  }
}

export default function ServicesPage({ onNavigateHome, prefill }: ServicesPageProps) {
  const [selectedService, setSelectedService] = useState<ServicesPageItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Request A Call Back state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [preparedInquiry, setPreparedInquiry] = useState<PreparedInquiry | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.service && SERVICES_CALLBACK_OPTIONS.includes(prefill.service)) {
      setService(prefill.service);
    }
    if (prefill.message) {
      setMessage(prefill.message);
    }
    setPreparedInquiry(null);
    setFormError('');
  }, [prefill]);

  const handleRequestForService = (item: ServicesPageItem) => {
    setSelectedService(null);
    setService(item.title);
    setMessage(
      `Hello Freightbroker team, I would like to discuss ${item.title} services and request a callback.`,
    );
    setPreparedInquiry(null);
    setFormError('');
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Please fill in your name, email address, and message.');
      setPreparedInquiry(null);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      setPreparedInquiry(null);
      return;
    }

    setFormError('');
    setCopied(false);
    setPreparedInquiry({
      name: trimmedName,
      email: trimmedEmail,
      phone: phone.trim() || 'Not provided',
      service: service || 'General Services Inquiry',
      message: trimmedMessage,
    });
  };

  const buildPlainTextBody = (inq: PreparedInquiry) =>
    [
      `Name: ${inq.name}`,
      `Email: ${inq.email}`,
      `Phone: ${inq.phone}`,
      `Service: ${inq.service}`,
      '',
      'Message:',
      inq.message,
    ].join('\n');

  const getMailtoHref = (inq: PreparedInquiry) => {
    const subject = encodeURIComponent(`Freightbroker Callback Request — ${inq.service}`);
    const body = encodeURIComponent(buildPlainTextBody(inq));
    return `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyInquiry = async () => {
    if (!preparedInquiry) return;
    try {
      await navigator.clipboard.writeText(buildPlainTextBody(preparedInquiry));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-white text-slate-900">
      {/* 1. TOP BANNER / PAGE HERO (Short, full-width logistics banner with dark navy overlay) */}
      <section
        aria-labelledby="services-page-hero-heading"
        className="relative overflow-hidden bg-[#0B173D] text-white"
      >
        <img
          src="/assets/freightbroker/breadcrumb-bg.jpg"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#08122E]/92 via-[#0E1E4E]/86 to-[#0B173D]/82"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16 lg:py-20">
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
                Services
              </li>
            </ol>
          </nav>

          <h1
            id="services-page-hero-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white"
          >
            Our{' '}
            <span className="bg-gradient-to-r from-[#60A5FA] via-[#93C5FD] to-[#F59E0B] bg-clip-text text-transparent">
              Services
            </span>
          </h1>
          <p className="mt-3.5 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            Reliable logistics and freight forwarding solutions designed to move your business
            forward.
          </p>
        </div>
      </section>

      {/* 2. OUR SERVICES SECTION (4 Spacious Cards) */}
      <section
        aria-labelledby="what-we-do-heading"
        className="bg-white py-20 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#2563EB] mb-3">
              OUR SERVICES
            </p>
            <h2
              id="what-we-do-heading"
              className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-slate-900"
            >
              What We{' '}
              <span className="bg-gradient-to-r from-[#2563EB] to-[#F59E0B] bg-clip-text text-transparent">
                Do?
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              Freight Forwarding, parcel delivery and courier services from your door to
              destinations worldwide, through scheduled and express services.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-9">
            {SERVICES_PAGE_ITEMS.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col h-full rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm transition-all duration-200 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/70"
              >
                {/* Large, Clear Service Image */}
                <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-100">
                  {!failedImages[item.id] ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#0E1E4E] to-[#1D4ED8] flex items-center justify-center">
                      <ServiceBadgeIcon id={item.id} />
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="flex flex-col flex-1 p-6 sm:p-8">
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                      <ServiceBadgeIcon id={item.id} />
                    </div>
                    <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-slate-600 text-[15px] sm:text-base leading-relaxed">
                    {item.description}
                  </p>

                  {/* 5 Service Features */}
                  <ul className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-slate-700">
                    {item.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Read More Button */}
                  <div className="mt-auto pt-7">
                    <button
                      type="button"
                      onClick={() => setSelectedService(item)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      <span>{item.buttonLabel}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CUSTOMER TESTIMONIALS */}
      <section
        aria-labelledby="services-testimonials-heading"
        className="bg-[#F8FAFC] py-20 lg:py-24 border-y border-slate-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#2563EB] mb-3">
              TESTIMONIALS
            </p>
            <h2
              id="services-testimonials-heading"
              className="text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-slate-900"
            >
              Our Customer{' '}
              <span className="bg-gradient-to-r from-[#2563EB] to-[#F59E0B] bg-clip-text text-transparent">
                Reviews
              </span>
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="relative flex flex-col justify-between rounded-2xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                <div
                  aria-hidden="true"
                  className="absolute -top-4 left-7 w-9 h-9 rounded-full bg-[#2563EB] text-white flex items-center justify-center shadow-md shadow-blue-600/25"
                >
                  <Quote className="w-4 h-4 fill-current" />
                </div>

                <blockquote className="mt-3 text-base sm:text-[17px] text-slate-700 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>

                <figcaption className="mt-7 pt-5 border-t border-slate-100 flex items-center gap-3.5">
                  <div
                    aria-hidden="true"
                    className="w-11 h-11 rounded-full bg-[#0E1E4E] text-white font-bold text-sm flex items-center justify-center shrink-0"
                  >
                    {item.initials}
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-bold text-slate-900">
                      {item.name}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-500">{item.role}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 4. REQUEST A CALL BACK SECTION */}
      <section
        id="contact"
        aria-labelledby="services-callback-heading"
        className="bg-white py-20 lg:py-24 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Column: Freightbroker Contact Info */}
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#2563EB] mb-3">
                CONTACT US
              </p>
              <h2
                id="services-callback-heading"
                className="text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-slate-900"
              >
                Request A{' '}
                <span className="bg-gradient-to-r from-[#2563EB] to-[#F59E0B] bg-clip-text text-transparent">
                  Call Back
                </span>
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Select a Freightbroker service and share your shipment requirements. Our brokerage
                specialists are available to help plan routes, capacity, and customs documentation.
              </p>

              <div className="mt-8 space-y-5">
                <a href={CONTACT_INFO.phoneHref} className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 group-hover:bg-blue-100 transition-colors">
                    <Phone className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Phone</p>
                    <p className="text-base text-slate-600 group-hover:text-[#2563EB] transition-colors">
                      {CONTACT_INFO.phone}
                    </p>
                  </div>
                </a>

                <a href={CONTACT_INFO.emailHref} className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 group-hover:bg-blue-100 transition-colors">
                    <Mail className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Email</p>
                    <p className="text-base text-slate-600 group-hover:text-[#2563EB] transition-colors">
                      {CONTACT_INFO.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Office Address</p>
                    <p className="text-base text-slate-600">{CONTACT_INFO.address}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Elevated Callback Form Card */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-slate-200 shadow-xl shadow-slate-200/50 p-6 sm:p-8 lg:p-9">
                <h3 className="text-xl font-bold text-slate-900">
                  Send us your service inquiry
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Complete the fields below to prepare your Freightbroker callback request.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="srv-cb-name"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Name <span className="text-amber-600">*</span>
                      </label>
                      <input
                        id="srv-cb-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your Name"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="srv-cb-email"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Email Address <span className="text-amber-600">*</span>
                      </label>
                      <input
                        id="srv-cb-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="srv-cb-phone"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="srv-cb-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 000-0000"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="srv-cb-service"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Service Selection
                      </label>
                      <select
                        id="srv-cb-service"
                        name="service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20"
                      >
                        <option value="">Select a service</option>
                        {SERVICES_CALLBACK_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="srv-cb-message"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Message <span className="text-amber-600">*</span>
                    </label>
                    <textarea
                      id="srv-cb-message"
                      name="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your cargo, route, timeline, or warehousing needs..."
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20 resize-y"
                    />
                  </div>

                  {formError && (
                    <p role="alert" className="text-sm font-medium text-red-600">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm sm:text-base shadow-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    Submit Now
                  </button>
                </form>

                {/* Honest dispatch notice — does not pretend a backend submitted the form */}
                {preparedInquiry && (
                  <div
                    role="status"
                    className="mt-6 rounded-xl bg-[#F8FAFC] border border-blue-200 p-5 space-y-3.5"
                  >
                    <div className="flex items-start gap-2.5">
                      <Info
                        className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="text-sm text-slate-700">
                        <p className="font-bold text-slate-900">
                          Callback Request Ready to Send
                        </p>
                        <p className="mt-1 leading-relaxed">
                          Direct web form submission is not connected to a mail server in this
                          preview. Use one of the options below to send your details to
                          Freightbroker directly:
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={getMailtoHref(preparedInquiry)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm transition-colors"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Open Email Draft ({CONTACT_INFO.email})</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyInquiry}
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
                            <span>Copy Details</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. COMPANY STATISTICS */}
      <section
        aria-labelledby="services-stats-heading"
        className="bg-gradient-to-b from-[#0E1E4E] via-[#0B173D] to-[#08122E] text-white py-16 lg:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-amber-400 mb-2.5">
              BY THE NUMBERS
            </p>
            <h2
              id="services-stats-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white"
            >
              Our Clients &amp; Operations
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {COMPANY_STATS.map((stat) => {
              const iconSrc = STAT_ICONS[stat.label];
              return (
                <div key={stat.label} className="text-center">
                  {iconSrc && (
                    <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center mx-auto mb-4">
                      <img
                        src={iconSrc}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-7 h-7 object-contain brightness-0 invert opacity-90"
                      />
                    </div>
                  )}
                  <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight tabular-nums leading-none">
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
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. TRUSTED PARTNERS */}
      <section
        aria-labelledby="services-partners-heading"
        className="bg-white border-b border-slate-100 py-12 sm:py-14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2
            id="services-partners-heading"
            className="text-center text-xs font-bold tracking-[0.16em] uppercase text-slate-400 mb-8"
          >
            TRUSTED BY LEADING COMPANIES WORLDWIDE
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 items-center justify-items-center">
            {TRUSTED_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="flex items-center justify-center px-3 py-2 opacity-80 hover:opacity-100 transition-opacity"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  width={partner.width}
                  height={partner.height}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="max-h-10 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Detail Modal for Read More buttons */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="services-page-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 bg-slate-100">
              {!failedImages[selectedService.id] && (
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              )}
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-900/75 text-white hover:bg-slate-900 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-7">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <ServiceBadgeIcon id={selectedService.id} />
                </div>
                <h3
                  id="services-page-modal-title"
                  className="text-2xl font-bold text-slate-900"
                >
                  {selectedService.title}
                </h3>
              </div>
              <p className="text-slate-600 leading-relaxed">{selectedService.overview}</p>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                {selectedService.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check
                      className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-medium text-sm hover:bg-slate-50 cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleRequestForService(selectedService)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 font-semibold text-sm cursor-pointer"
                >
                  <span>Request A Call Back</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
