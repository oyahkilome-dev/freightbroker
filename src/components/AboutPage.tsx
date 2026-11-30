import { useState } from 'react';
import {
  ChevronRight,
  Compass,
  Eye,
  History,
  Phone,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/freightbrokerData';
import {
  ABOUT_BENEFITS,
  ABOUT_GALLERY_IMAGES,
  ABOUT_STATS,
  COMPANY_STATEMENTS,
  CompanyStatement,
  TEAM_MEMBERS,
} from '../data/aboutPageData';

interface AboutPageProps {
  onNavigateHome: () => void;
}

function StatementIcon({ id }: { id: CompanyStatement['id'] }) {
  switch (id) {
    case 'history':
      return <History className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />;
    case 'mission':
      return <Compass className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />;
    default:
      return <Eye className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />;
  }
}

export default function AboutPage({ onNavigateHome }: AboutPageProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <div className="bg-white text-slate-900">
      {/* 1. TOP PAGE BANNER */}
      <section
        aria-labelledby="about-page-hero-heading"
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
                About Us
              </li>
            </ol>
          </nav>

          <h1
            id="about-page-hero-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white"
          >
            About{' '}
            <span className="bg-gradient-to-r from-[#60A5FA] via-[#93C5FD] to-[#F59E0B] bg-clip-text text-transparent">
              Company
            </span>
          </h1>
          <p className="mt-3.5 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            Discover the people, experience and commitment behind Freightbroker.
          </p>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION */}
      <section
        aria-labelledby="about-company-intro-heading"
        className="bg-white py-20 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#2563EB] mb-3">
                About Company
              </p>
              <h2
                id="about-company-intro-heading"
                className="text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-slate-900 leading-[1.15]"
              >
                Welcome to Freightbroker, your{' '}
                <span className="bg-gradient-to-r from-[#2563EB] to-[#F59E0B] bg-clip-text text-transparent">
                  freight and delivery partner
                </span>
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Transport offers a host of logistic management services and supply chain
                solutions. We provide innovative solutions with the best people, processes, and
                technology to drive uncommon value for your company.
              </p>
            </div>
          </div>

          {/* Three Supplied About Company Images */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {ABOUT_GALLERY_IMAGES.map((img, idx) => (
              <div
                key={img.src}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm hover:shadow-lg hover:shadow-slate-200/70 transition-all duration-200"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  {!failedImages[`gallery-${idx}`] ? (
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [`gallery-${idx}`]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#0E1E4E] to-[#1D4ED8] flex items-center justify-center p-4 text-center text-white text-sm font-semibold">
                      Freightbroker Operations
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. COMPANY STATISTICS */}
      <section
        aria-labelledby="about-stats-heading"
        className="bg-gradient-to-b from-[#0E1E4E] via-[#0B173D] to-[#08122E] text-white py-16 lg:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 id="about-stats-heading" className="sr-only">
            Freightbroker Company Statistics
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {ABOUT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white/[0.05] border border-white/10 p-6 sm:p-7 text-center transition-colors hover:bg-white/[0.08]"
              >
                <div className="w-14 h-14 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center mx-auto mb-5">
                  <img
                    src={stat.icon}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 object-contain brightness-0 invert opacity-95"
                  />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight tabular-nums leading-none">
                  {stat.value}
                  {stat.unit && (
                    <span className="text-xl sm:text-2xl font-bold text-amber-400 ml-1">
                      {stat.unit}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-100">{stat.label}</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY PEOPLE CHOOSE US */}
      <section
        aria-labelledby="about-benefits-heading"
        className="bg-[#F8FAFC] py-20 lg:py-24 border-b border-slate-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-amber-600 mb-3">
              Our Benefit
            </p>
            <h2
              id="about-benefits-heading"
              className="text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-slate-900"
            >
              Why People{' '}
              <span className="bg-gradient-to-r from-[#2563EB] to-[#F59E0B] bg-clip-text text-transparent">
                Choose Us?
              </span>
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {ABOUT_BENEFITS.map((benefit) => (
              <article
                key={benefit.id}
                className="flex flex-col h-full rounded-2xl bg-white border border-slate-200 p-7 shadow-sm transition-all duration-200 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-200/60"
              >
                <div className="w-14 h-14 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-5 shrink-0">
                  <img
                    src={benefit.icon}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 object-contain"
                  />
                </div>
                <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                  {benefit.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HISTORY, MISSION AND VISION */}
      <section
        id="history"
        aria-labelledby="about-statements-heading"
        className="bg-white py-20 lg:py-24 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#2563EB] mb-3">
              Our Foundation
            </p>
            <h2
              id="about-statements-heading"
              className="text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-slate-900"
            >
              History, Mission &amp;{' '}
              <span className="bg-gradient-to-r from-[#2563EB] to-[#F59E0B] bg-clip-text text-transparent">
                Vision
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
            {COMPANY_STATEMENTS.map((statement) => (
              <article
                key={statement.id}
                className="flex flex-col h-full rounded-2xl bg-[#F8FAFC] border border-slate-200 p-7 sm:p-8 transition-all duration-200 hover:bg-white hover:border-blue-200 hover:shadow-lg hover:shadow-slate-200/60"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-100/80 flex items-center justify-center mb-5 shrink-0">
                  <StatementIcon id={statement.id} />
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                  {statement.title}
                </h3>
                <p className="mt-3 text-[15px] sm:text-base text-slate-600 leading-relaxed">
                  {statement.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CALL-TO-ACTION SECTION */}
      <section
        aria-labelledby="about-cta-heading"
        className="relative overflow-hidden bg-[#0B173D] text-white py-16 sm:py-20 lg:py-24"
      >
        <img
          src="/assets/freightbroker/hero.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#08122E]/92 via-[#0E1E4E]/88 to-[#1D4ED8]/82"
        />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2
            id="about-cta-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-snug"
          >
            You have one number to call and receive one reconciled invoice for all your freight
          </h2>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 font-bold text-sm sm:text-base shadow-lg shadow-amber-500/25 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Call Us Now</span>
            </a>
            <a
              href={CONTACT_INFO.phoneHref}
              className="text-base sm:text-lg font-semibold text-blue-100 hover:text-white transition-colors tabular-nums"
            >
              {CONTACT_INFO.phone}
            </a>
          </div>
        </div>
      </section>

      {/* 7. MEET OUR TEAM */}
      <section
        id="team"
        aria-labelledby="about-team-heading"
        className="bg-[#F8FAFC] py-20 lg:py-24 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#2563EB] mb-3">
              Our Expert
            </p>
            <h2
              id="about-team-heading"
              className="text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-slate-900"
            >
              Meet Our{' '}
              <span className="bg-gradient-to-r from-[#2563EB] to-[#F59E0B] bg-clip-text text-transparent">
                Team Member
              </span>
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="group flex flex-col h-full rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm transition-all duration-200 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-200/70"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-slate-100">
                  {!failedImages[member.id] ? (
                    <img
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [member.id]: true }))
                      }
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#0E1E4E] to-[#1D4ED8] flex items-center justify-center">
                      <span className="text-3xl font-extrabold text-white">
                        {member.initials}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-5 sm:p-6 text-center">
                  <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#2563EB]">{member.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
