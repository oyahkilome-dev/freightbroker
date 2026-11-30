import { useState, useEffect, FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Info,
  Mail,
  MapPin,
  Phone,
  Truck,
  X,
} from 'lucide-react';
import {
  ArticleItem,
  CONTACT_INFO,
  NEWS_ARTICLES,
  SERVICE_OPTIONS,
} from '../data/freightbrokerData';

export interface CallbackPrefill {
  service?: string;
  message?: string;
  nonce: number;
}

interface CallbackAndNewsProps {
  prefill: CallbackPrefill | null;
}

interface PreparedInquiry {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export default function CallbackAndNews({ prefill }: CallbackAndNewsProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [preparedInquiry, setPreparedInquiry] = useState<PreparedInquiry | null>(null);
  const [copied, setCopied] = useState(false);

  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!prefill) return;
    if (prefill.service) setService(prefill.service);
    if (prefill.message) setMessage(prefill.message);
    setPreparedInquiry(null);
    setFormError('');
  }, [prefill]);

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
      service: service || 'General Logistics Inquiry',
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
    <>
      {/* Vibrant Royal-Blue Ready-to-Ship CTA Band (matching reference screenshot 3) */}
      <section
        aria-labelledby="cta-banner-heading"
        className="bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#1E40AF] py-16 sm:py-20 text-white"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center mx-auto mb-5">
            <Truck className="w-6 h-6 text-white" aria-hidden="true" />
          </div>
          <h2
            id="cta-banner-heading"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
          >
            Ready to Ship?
          </h2>
          <p className="mt-3.5 text-base sm:text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Partner with Freightbroker for scheduled air, ocean, rail, and warehousing support
            built around your delivery calendar.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#1D4ED8] hover:bg-slate-100 font-semibold text-sm sm:text-base shadow-md transition-colors whitespace-nowrap"
            >
              <span>Request A Call Back</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/40 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call {CONTACT_INFO.phone}</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 10: Request A Call Back */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="bg-white py-20 lg:py-28 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Column: Freightbroker Contact Info */}
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-widest uppercase text-[#2563EB] mb-3">
                Contact Us
              </p>
              <h2
                id="contact-heading"
                className="text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-slate-900"
              >
                Request A{' '}
                <span className="bg-gradient-to-r from-[#2563EB] to-[#F59E0B] bg-clip-text text-transparent">
                  Call Back
                </span>
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Have questions about our freight forwarding services or need a shipment plan?
                Reach our brokerage team directly by phone, email, or the callback form.
              </p>

              <div className="mt-8 space-y-5">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-start gap-4 group"
                >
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

                <a
                  href={CONTACT_INFO.emailHref}
                  className="flex items-start gap-4 group"
                >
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
                <h3 className="text-xl font-bold text-slate-900">Send us your shipment details</h3>
                <p className="mt-1 text-sm text-slate-500">
                  Complete the fields below to prepare your Freightbroker callback request.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="cb-name"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Name <span className="text-amber-600">*</span>
                      </label>
                      <input
                        id="cb-name"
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
                        htmlFor="cb-email"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Email Address <span className="text-amber-600">*</span>
                      </label>
                      <input
                        id="cb-email"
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
                        htmlFor="cb-phone"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="cb-phone"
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
                        htmlFor="cb-service"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Service Selection
                      </label>
                      <select
                        id="cb-service"
                        name="service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20"
                      >
                        <option value="">Select a service</option>
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cb-message"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Message <span className="text-amber-600">*</span>
                    </label>
                    <textarea
                      id="cb-message"
                      name="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your shipment origin, destination, cargo type, or schedule..."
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

                {/* Honest dispatch notice — never pretends backend delivery without a connected endpoint */}
                {preparedInquiry && (
                  <div
                    role="status"
                    className="mt-6 rounded-xl bg-[#F8FAFC] border border-blue-200 p-5 space-y-3.5"
                  >
                    <div className="flex items-start gap-2.5">
                      <Info className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                      <div className="text-sm text-slate-700">
                        <p className="font-bold text-slate-900">
                          Callback Request Ready to Send
                        </p>
                        <p className="mt-1 leading-relaxed">
                          Direct web form submission is not connected to a mail server in this
                          preview. Use one of the verified options below to send your details to
                          Freightbroker immediately:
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

      {/* SECTION 11: Latest News & Insights */}
      <section
        id="news"
        aria-labelledby="news-heading"
        className="bg-[#F8FAFC] py-20 lg:py-28 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold tracking-widest uppercase text-[#2563EB] mb-3">
              Insight and Trends
            </p>
            <h2
              id="news-heading"
              className="text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-slate-900"
            >
              Latest News &amp;{' '}
              <span className="bg-gradient-to-r from-[#2563EB] to-[#F59E0B] bg-clip-text text-transparent">
                Insights
              </span>
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
            {NEWS_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="group flex flex-col h-full rounded-2xl bg-white border border-slate-200 overflow-hidden transition-all duration-200 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-200/60"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  {!failedImages[article.id] ? (
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [article.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-800 to-blue-950 flex items-center justify-center p-4 text-white text-sm font-semibold text-center">
                      {article.category}
                    </div>
                  )}
                </div>

                <div className="flex flex-col flex-1 p-6">
                  {/* Unboxed clean metadata following zero-pill discipline */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
                    <span className="text-[#2563EB] font-semibold">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.author}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                  </div>

                  <h3 className="mt-3 text-lg sm:text-xl font-bold text-slate-900 leading-snug tracking-tight group-hover:text-[#2563EB] transition-colors">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    {article.description}
                  </p>

                  <div className="mt-auto pt-6">
                    <button
                      type="button"
                      onClick={() => setSelectedArticle(article)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                    >
                      <span>Read More</span>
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

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 bg-slate-100">
              {!failedImages[selectedArticle.id] && (
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              )}
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article preview"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-900/75 text-white hover:bg-slate-900 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
                <span className="text-[#2563EB] font-semibold">{selectedArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>by {selectedArticle.author}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedArticle.date}</span>
              </div>
              <h3 id="article-modal-title" className="mt-2.5 text-2xl font-bold text-slate-900">
                {selectedArticle.title}
              </h3>
              <p className="mt-3 text-slate-700 leading-relaxed">{selectedArticle.description}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {selectedArticle.summaryPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                <a
                  href={selectedArticle.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                >
                  <span>Open Original Freightbroker Article</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
