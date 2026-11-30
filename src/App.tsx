/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect } from 'react';
import Header, { ActivePage } from './components/Header';
import HeroTracking from './components/HeroTracking';
import PartnersAndServices from './components/PartnersAndServices';
import WhyChooseUs from './components/WhyChooseUs';
import ShippingCalculator from './components/ShippingCalculator';
import ProjectsAndTestimonials from './components/ProjectsAndTestimonials';
import CallbackAndNews, { CallbackPrefill } from './components/CallbackAndNews';
import Footer from './components/Footer';
import ServicesPage from './components/ServicesPage';
import AboutPage from './components/AboutPage';
import BlogPage from './components/BlogPage';
import ContactPage from './components/ContactPage';

function getPageFromPath(): ActivePage {
  if (typeof window !== 'undefined') {
    const path = window.location.pathname.toLowerCase();
    if (path.startsWith('/services')) return 'services';
    if (path.startsWith('/about')) return 'about';
    if (path.startsWith('/blog')) return 'blog';
    if (path.startsWith('/contact')) return 'contact';
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>(getPageFromPath);
  const [callbackPrefill, setCallbackPrefill] = useState<CallbackPrefill | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setActivePage(getPageFromPath());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback((page: ActivePage, sectionId?: string) => {
    const targetPath =
      page === 'services'
        ? '/services'
        : page === 'about'
          ? '/about'
          : page === 'blog'
            ? '/blog'
            : page === 'contact'
              ? '/contact'
              : '/';
    const targetUrl = sectionId ? `${targetPath}#${sectionId}` : targetPath;
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({ page }, '', targetUrl);
    }

    setActivePage(page);

    if (sectionId) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handlePrefillCallback = useCallback(
    (prefill: { service?: string; message?: string }) => {
      setCallbackPrefill({
        ...prefill,
        nonce: Date.now(),
      });
      if (activePage === 'about' || activePage === 'blog') {
        handleNavigate('contact', 'contact-form');
        return;
      }
      if (activePage === 'contact') {
        const formEl = document.getElementById('contact-form');
        if (formEl) {
          formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }
      const el = document.getElementById('contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [activePage, handleNavigate],
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 antialiased overflow-x-clip">
      {/* Section 1: Header / Navigation */}
      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        onPrefillCallback={handlePrefillCallback}
      />

      <main className="flex-1">
        {activePage === 'services' ? (
          <ServicesPage
            onNavigateHome={() => handleNavigate('home')}
            prefill={callbackPrefill}
          />
        ) : activePage === 'about' ? (
          <AboutPage onNavigateHome={() => handleNavigate('home')} />
        ) : activePage === 'blog' ? (
          <BlogPage onNavigateHome={() => handleNavigate('home')} />
        ) : activePage === 'contact' ? (
          <ContactPage
            onNavigateHome={() => handleNavigate('home')}
            prefill={callbackPrefill}
          />
        ) : (
          <>
            {/* Section 2: Hero & Shipment Tracking + Section 3: Company Statistics */}
            <HeroTracking onPrefillCallback={handlePrefillCallback} />

            {/* Section 4: Trusted Partners + Section 5: Our Services */}
            <PartnersAndServices onPrefillCallback={handlePrefillCallback} />

            {/* Section 6: Why Choose Us */}
            <WhyChooseUs />

            {/* Section 7: Shipping Cost Calculator */}
            <ShippingCalculator onPrefillCallback={handlePrefillCallback} />

            {/* Section 8: Projects / Completed Work + Section 9: Customer Testimonials */}
            <ProjectsAndTestimonials onPrefillCallback={handlePrefillCallback} />

            {/* Section 10: Ready-to-Ship CTA & Request A Callback + Section 11: Latest News */}
            <CallbackAndNews prefill={callbackPrefill} />
          </>
        )}
      </main>

      {/* Section 12: Footer */}
      <Footer
        onNavigate={handleNavigate}
        onPrefillCallback={handlePrefillCallback}
      />
    </div>
  );
}
