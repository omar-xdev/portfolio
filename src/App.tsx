import React, { useCallback, useEffect, useState } from 'react';
import type { Lang, RouteId, RouteState } from './types/portfolio';
import {
  buildHash,
  getDirection,
  parseRouteFromHash,
} from './utils/portfolio';
import { FloatingNav } from './components/FloatingNav';
import { Footer } from './components/Footer';
import { BookingModal, LegalModal } from './components/Modals';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const LANG_STORAGE_KEY = 'omar-portfolio-lang';

function getInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'ar' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage unavailability
  }
  return 'en';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [routeState, setRouteState] = useState<RouteState>(() =>
    parseRouteFromHash(window.location.hash),
  );
  const [bookingOpen, setBookingOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  // Sync HTML lang, true RTL/LTR dir, document title, and persistence without reloading
  useEffect(() => {
    const dir = getDirection(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title =
      lang === 'ar'
        ? 'عمر مختار السروري — مهندس برمجيات وأمن سيبراني'
        : 'Omar Mokhtar Al-Sarori — Software & Cybersecurity Engineer';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage unavailability
    }
  }, [lang]);

  // Listen to browser back/forward hash changes
  useEffect(() => {
    const onHashChange = () => {
      setRouteState(parseRouteFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Scroll to target section or top whenever route changes
  useEffect(() => {
    if (routeState.section) {
      const targetId = routeState.section;
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [routeState]);

  const navigate = useCallback(
    (route: RouteId, section?: string) => {
      const nextHash = buildHash(route, undefined, section);
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      } else {
        setRouteState({ route, section });
      }
    },
    [],
  );

  const openProject = useCallback((slug?: string) => {
    const nextHash = buildHash('work', slug);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRouteState({ route: 'work', projectSlug: slug });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#f9f9f9] text-[#1c1c1c]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[80] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#181818] focus:text-[#e5ff33] text-sm font-medium"
      >
        {lang === 'ar' ? 'تجاوز إلى المحتوى' : 'Skip to content'}
      </a>

      <FloatingNav
        lang={lang}
        activeRoute={routeState.route}
        onNavigate={navigate}
        onChangeLang={setLang}
        onOpenBooking={() => setBookingOpen(true)}
      />

      <main id="main" className="flex-1">
        {routeState.route === 'home' && (
          <HomePage
            lang={lang}
            onNavigate={navigate}
            onOpenProject={openProject}
            onOpenBooking={() => setBookingOpen(true)}
          />
        )}

        {routeState.route === 'work' && (
          <WorkPage
            lang={lang}
            selectedSlug={routeState.projectSlug}
            onSelectProject={openProject}
            onNavigate={navigate}
            onOpenBooking={() => setBookingOpen(true)}
          />
        )}

        {routeState.route === 'services' && (
          <ServicesPage
            lang={lang}
            initialFocusSlug={routeState.section}
            onNavigate={navigate}
            onOpenBooking={() => setBookingOpen(true)}
          />
        )}

        {routeState.route === 'about' && (
          <AboutPage
            lang={lang}
            onNavigate={navigate}
            onOpenProject={openProject}
            onOpenBooking={() => setBookingOpen(true)}
          />
        )}

        {routeState.route === 'contact' && (
          <ContactPage
            lang={lang}
            onNavigate={navigate}
            onOpenBooking={() => setBookingOpen(true)}
            onOpenLegal={(type) => setLegalModal(type)}
          />
        )}
      </main>

      <Footer
        lang={lang}
        onNavigate={navigate}
        onOpenBooking={() => setBookingOpen(true)}
        onOpenLegal={(type) => setLegalModal(type)}
      />

      <BookingModal
        open={bookingOpen}
        lang={lang}
        onClose={() => setBookingOpen(false)}
        onJumpToForm={() => navigate('contact', 'contact-form')}
      />

      <LegalModal
        type={legalModal}
        lang={lang}
        onClose={() => setLegalModal(null)}
      />
    </div>
  );
}
