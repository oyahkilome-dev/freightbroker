import { MouseEvent as ReactMouseEvent } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/freightbrokerData';
import { ActivePage } from './Header';

interface FooterProps {
  onNavigate: (page: ActivePage, sectionId?: string) => void;
  onPrefillCallback: (prefill: { service?: string; message?: string }) => void;
}

export default function Footer({ onNavigate, onPrefillCallback }: FooterProps) {
  const handleLink = (
    e: ReactMouseEvent<HTMLAnchorElement>,
    page: ActivePage,
    sectionId?: string,
  ) => {
    e.preventDefault();
    onNavigate(page, sectionId);
  };

  const handleClientLogin = () => {
    onPrefillCallback({
      message: 'Hello Freightbroker team, I am requesting Client Login access or account assistance.',
    });
  };

  const handleJoinTeam = () => {
    onPrefillCallback({
      message: 'Hello Freightbroker team, I am interested in career opportunities and joining the team.',
    });
  };

  return (
    <footer className="bg-[#0C1425] text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Existing Freightbroker Logo & About */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="/"
              onClick={(e) => handleLink(e, 'home')}
              aria-label="Freightbroker Home"
              className="inline-block"
            >
              <img
                src="/assets/freightbroker/footer-logo.png"
                alt="Freightbroker"
                width={235}
                height={26}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-6 w-auto object-contain"
              />
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Fast, reliable shipping and logistics services worldwide. From freight forwarding to
              last-mile delivery, we move your business forward.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { label: 'Facebook', href: 'https://www.facebook.com/', text: 'f' },
                { label: 'X', href: 'https://x.com/', text: 'X' },
                { label: 'LinkedIn', href: 'https://www.linkedin.com/', text: 'in' },
                { label: 'Pinterest', href: 'https://www.pinterest.com/', text: 'P' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:bg-[#2563EB] hover:border-[#2563EB] text-slate-300 hover:text-white text-xs font-bold flex items-center justify-center transition-colors"
                >
                  {social.text}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="/about#history"
                  onClick={(e) => handleLink(e, 'about', 'history')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  History
                </a>
              </li>
              <li>
                <a
                  href="/about#team"
                  onClick={(e) => handleLink(e, 'about', 'team')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Our Staff
                </a>
              </li>
              <li>
                <a
                  href="/#partners"
                  onClick={(e) => handleLink(e, 'home', 'partners')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Our Partners
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  onClick={(e) => handleLink(e, 'blog')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Services
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="/services"
                  onClick={(e) => handleLink(e, 'services')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Air Shipping
                </a>
              </li>
              <li>
                <a
                  href="/about#team"
                  onClick={(e) => handleLink(e, 'about', 'team')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Expert Staff
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => handleLink(e, 'services')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Ground Shipping
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => handleLink(e, 'services')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Logistic Services
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contacts */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Contacts
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                  <span>{CONTACT_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Supported Links */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-400">
          <p>Copyright &copy; 2026 Freightbroker. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={handleClientLogin}
              className="text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              Client Login
            </button>
            <button
              type="button"
              onClick={handleJoinTeam}
              className="text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              Join Team
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
