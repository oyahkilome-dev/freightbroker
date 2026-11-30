import { useState, useRef, useEffect, MouseEvent as ReactMouseEvent } from 'react';
import { ChevronDown, MapPin, Menu, Phone, User, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/freightbrokerData';

export type ActivePage = 'home' | 'services' | 'about' | 'blog' | 'contact';

interface HeaderProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage, sectionId?: string) => void;
  onPrefillCallback: (prefill: { service?: string; message?: string }) => void;
}

const PAGES_SUBMENU = [
  { label: 'Company Overview', sectionId: 'about' },
  { label: 'Why Choose Us', sectionId: 'why-choose-us' },
  { label: 'Shipping Calculator', sectionId: 'calculator' },
  { label: 'Completed Projects', sectionId: 'projects' },
  { label: 'Client Testimonials', sectionId: 'testimonials' },
];

export default function Header({ activePage, onNavigate, onPrefillCallback }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pagesOpen, setPagesOpen] = useState(false);
  const [mobilePagesOpen, setMobilePagesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setPagesOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLinkNavigate = (
    e: ReactMouseEvent<HTMLAnchorElement>,
    page: ActivePage,
    sectionId?: string,
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    setPagesOpen(false);
    onNavigate(page, sectionId);
  };

  const handleContactNavigate = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    setPagesOpen(false);
    onNavigate('contact');
  };

  const handleAccountAction = () => {
    setMobileOpen(false);
    onPrefillCallback({
      message: 'Hello Freightbroker team, I would like to register for a client account or request portal sign-in details.',
    });
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0B1739]/95 backdrop-blur-md border-b border-white/10">
      {/* Compact desktop utility bar with Freightbroker contact info & client access */}
      <div className="hidden lg:block border-b border-white/10 bg-[#08112B]">
        <div className="max-w-7xl mx-auto px-6 h-10 flex items-center justify-between text-xs text-slate-300">
          <div className="flex items-center gap-6">
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center gap-2 hover:text-white transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
              <span>{CONTACT_INFO.phone}</span>
            </a>
            <span className="inline-flex items-center gap-2 text-slate-300 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" aria-hidden="true" />
              <span>{CONTACT_INFO.address}</span>
            </span>
          </div>
          <button
            type="button"
            onClick={handleAccountAction}
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
          >
            <User className="w-3.5 h-3.5 text-blue-400 shrink-0" aria-hidden="true" />
            <span>Register or Sign in</span>
          </button>
        </div>
      </div>

      {/* Main 3-zone Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Existing Freightbroker Logo */}
        <a
          href="/"
          onClick={(e) => handleLinkNavigate(e, 'home')}
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
          aria-label="Freightbroker Home"
        >
          <img
            src="/assets/freightbroker/footer-logo.png"
            alt="Freightbroker"
            width={235}
            height={26}
            referrerPolicy="no-referrer"
            className="h-5 sm:h-6 w-auto object-contain"
          />
        </a>

        {/* Zone 2: Primary Navigation Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-200">
          <a
            href="/"
            onClick={(e) => handleLinkNavigate(e, 'home')}
            className={`hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
              activePage === 'home'
                ? 'border-amber-400 text-white'
                : 'border-transparent hover:border-amber-400'
            }`}
          >
            Home
          </a>
          <a
            href="/services"
            onClick={(e) => handleLinkNavigate(e, 'services')}
            aria-current={activePage === 'services' ? 'page' : undefined}
            className={`hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
              activePage === 'services'
                ? 'border-amber-400 text-white'
                : 'border-transparent hover:border-amber-400'
            }`}
          >
            Services
          </a>
          <a
            href="/about"
            onClick={(e) => handleLinkNavigate(e, 'about')}
            aria-current={activePage === 'about' ? 'page' : undefined}
            className={`hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
              activePage === 'about'
                ? 'border-amber-400 text-white'
                : 'border-transparent hover:border-amber-400'
            }`}
          >
            About
          </a>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setPagesOpen((prev) => !prev)}
              aria-expanded={pagesOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1 hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
            >
              <span>Pages</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${pagesOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            {pagesOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-2 w-52 rounded-xl bg-white shadow-xl border border-slate-200 py-2 text-slate-700"
              >
                {PAGES_SUBMENU.map((item) => (
                  <a
                    key={item.sectionId}
                    href={`/#${item.sectionId}`}
                    role="menuitem"
                    onClick={(e) => handleLinkNavigate(e, 'home', item.sectionId)}
                    className="block px-4 py-2.5 text-sm font-medium hover:bg-slate-50 hover:text-blue-600 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="/blog"
            onClick={(e) => handleLinkNavigate(e, 'blog')}
            aria-current={activePage === 'blog' ? 'page' : undefined}
            className={`hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
              activePage === 'blog'
                ? 'border-amber-400 text-white'
                : 'border-transparent hover:border-amber-400'
            }`}
          >
            Blog
          </a>
          <a
            href="/contact"
            onClick={handleContactNavigate}
            aria-current={activePage === 'contact' ? 'page' : undefined}
            className={`hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
              activePage === 'contact'
                ? 'border-amber-400 text-white'
                : 'border-transparent hover:border-amber-400'
            }`}
          >
            Contacts
          </a>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            onClick={handleContactNavigate}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-semibold bg-[#2563EB] hover:bg-[#1D4ED8] text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
          >
            Get In Touch
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0A1433] px-4 py-5 space-y-4">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1 text-base font-medium text-slate-100">
            <a
              href="/"
              onClick={(e) => handleLinkNavigate(e, 'home')}
              className={`px-3 py-2.5 rounded-lg hover:bg-white/10 ${
                activePage === 'home' ? 'bg-white/10 text-amber-400' : ''
              }`}
            >
              Home
            </a>
            <a
              href="/services"
              onClick={(e) => handleLinkNavigate(e, 'services')}
              aria-current={activePage === 'services' ? 'page' : undefined}
              className={`px-3 py-2.5 rounded-lg hover:bg-white/10 ${
                activePage === 'services' ? 'bg-white/10 text-amber-400' : ''
              }`}
            >
              Services
            </a>
            <a
              href="/about"
              onClick={(e) => handleLinkNavigate(e, 'about')}
              aria-current={activePage === 'about' ? 'page' : undefined}
              className={`px-3 py-2.5 rounded-lg hover:bg-white/10 ${
                activePage === 'about' ? 'bg-white/10 text-amber-400' : ''
              }`}
            >
              About
            </a>
            <div>
              <button
                type="button"
                onClick={() => setMobilePagesOpen((prev) => !prev)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <span>Pages</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${mobilePagesOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {mobilePagesOpen && (
                <div className="pl-4 mt-1 space-y-1 border-l border-white/15 ml-3">
                  {PAGES_SUBMENU.map((item) => (
                    <a
                      key={item.sectionId}
                      href={`/#${item.sectionId}`}
                      onClick={(e) => handleLinkNavigate(e, 'home', item.sectionId)}
                      className="block px-3 py-2 text-sm text-slate-300 hover:text-white"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <a
              href="/blog"
              onClick={(e) => handleLinkNavigate(e, 'blog')}
              aria-current={activePage === 'blog' ? 'page' : undefined}
              className={`px-3 py-2.5 rounded-lg hover:bg-white/10 ${
                activePage === 'blog' ? 'bg-white/10 text-amber-400' : ''
              }`}
            >
              Blog
            </a>
            <a
              href="/contact"
              onClick={handleContactNavigate}
              aria-current={activePage === 'contact' ? 'page' : undefined}
              className={`px-3 py-2.5 rounded-lg hover:bg-white/10 ${
                activePage === 'contact' ? 'bg-white/10 text-amber-400' : ''
              }`}
            >
              Contacts
            </a>
          </nav>

          <div className="pt-4 border-t border-white/10 space-y-3 text-sm text-slate-300">
            <a href={CONTACT_INFO.phoneHref} className="flex items-center gap-2.5 hover:text-white">
              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{CONTACT_INFO.phone}</span>
            </a>
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
              <span>{CONTACT_INFO.address}</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={handleAccountAction}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/20 text-white text-sm font-medium hover:bg-white/10 cursor-pointer"
              >
                <User className="w-4 h-4" />
                <span>Register or Sign in</span>
              </button>
              <a
                href="/contact"
                onClick={handleContactNavigate}
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 text-sm font-semibold"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
