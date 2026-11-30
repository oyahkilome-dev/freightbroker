import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Plane,
  Ship,
  TrainFront,
  Warehouse,
  X,
} from 'lucide-react';
import {
  SERVICES,
  ServiceItem,
  TRUSTED_PARTNERS,
} from '../data/freightbrokerData';

interface PartnersAndServicesProps {
  onPrefillCallback: (prefill: { service?: string; message?: string }) => void;
}

function ServiceIcon({ id }: { id: string }) {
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

export default function PartnersAndServices({ onPrefillCallback }: PartnersAndServicesProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleRequestService = (service: ServiceItem) => {
    setSelectedService(null);
    onPrefillCallback({
      service: service.serviceOption,
      message: `Hello Freightbroker team, I would like to discuss ${service.title} options and scheduling.`,
    });
  };

  return (
    <>
      {/* SECTION 4: Trusted Partners */}
      <section
        id="partners"
        aria-labelledby="partners-heading"
        className="bg-white border-b border-slate-100 py-11 sm:py-14 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2
            id="partners-heading"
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

      {/* SECTION 5: Our Services */}
      <section id="services" aria-labelledby="services-heading" className="bg-white py-20 lg:py-28 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold tracking-widest uppercase text-[#2563EB] mb-3">
              Our Services
            </p>
            <h2
              id="services-heading"
              className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-slate-900"
            >
              Complete Logistics{' '}
              <span className="bg-gradient-to-r from-[#2563EB] to-[#F59E0B] bg-clip-text text-transparent">
                Solutions
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              From air freight to last-mile delivery, we offer end-to-end shipping services
              tailored to your business needs.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col h-full rounded-2xl border border-slate-200 bg-white overflow-hidden transition-all duration-200 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-200/60"
              >
                {/* Authentic Freightbroker Service Photo */}
                <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-slate-100">
                  {!failedImages[service.id] ? (
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [service.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-800 to-blue-950 flex items-center justify-center">
                      <ServiceIcon id={service.id} />
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="flex flex-col flex-1 p-6 sm:p-7">
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                      <ServiceIcon id={service.id} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-slate-600 text-[15px] leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 text-sm text-slate-600">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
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

          <div className="mt-12 text-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
            >
              <span>Need a custom logistics plan? Contact our team</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Service Details Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48 bg-slate-100">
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
                  <ServiceIcon id={selectedService.id} />
                </div>
                <h3 id="service-modal-title" className="text-2xl font-bold text-slate-900">
                  {selectedService.title}
                </h3>
              </div>
              <p className="text-slate-600 leading-relaxed">{selectedService.details}</p>
              <ul className="mt-5 space-y-2 text-sm text-slate-700">
                {selectedService.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-medium text-sm hover:bg-slate-50 cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleRequestService(selectedService)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm cursor-pointer"
                >
                  <span>Request A Call Back</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
