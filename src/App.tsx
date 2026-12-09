import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ClarityCompass } from './components/ClarityCompass';
import { ServicesSection } from './components/ServicesSection';
import { CounselorsSection } from './components/CounselorsSection';
import { BookingSection } from './components/BookingSection';
import { VisitAndFooter } from './components/VisitAndFooter';
import { LegalPage } from './components/LegalPage';
import {
  type AuthUser,
  type ClientAppointment,
} from './components/ClientPortalModal';
import { ClientProfilePage } from './components/ClientProfilePage';
import { MobileStickyBar } from './components/MobileStickyBar';
import { SERVICES, type CompassPath } from './data/aarohanContent';
import { clamp, prefersReducedMotion, smoothDamp } from './motion/oilMotion';
import { fetchActiveCounselors } from './services/api';
import type { Counselor } from './types';

export function App() {
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [counselors, setCounselors] = useState<Counselor[]>([]);
  const [selectedService, setSelectedService] = useState<string>(SERVICES[1].title);
  const [selectedCounselorId, setSelectedCounselorId] = useState<number | null>(1);
  const [selectedFocusPillar, setSelectedFocusPillar] = useState<string>('');
  const [selectedAudience, setSelectedAudience] = useState<string>('Student');
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [appointments, setAppointments] = useState<ClientAppointment[]>([]);
  const [isProfilePage, setIsProfilePage] = useState(
    () => typeof window !== 'undefined' && window.location.pathname === '/profile'
  );

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.user) {
          setAuthUser(data.user);
          setAppointments(data.appointments || []);
        }
      })
      .catch(() => {});
  }, []);

  const handleSignOut = async () => {
    await fetch('/api/auth/me', { method: 'DELETE' }).catch(() => {});
    setAuthUser(null);
    setAppointments([]);
    if (isProfilePage) openHomePage();
  };
  const [legalPage, setLegalPage] = useState<'privacy' | 'terms' | null>(() => {
    if (typeof window === 'undefined') return null;
    if (window.location.pathname === '/privacy-policy') return 'privacy';
    if (window.location.pathname === '/terms-and-conditions') return 'terms';
    return null;
  });

  useEffect(() => {
    const onPopState = () => {
      if (window.location.pathname === '/privacy-policy') setLegalPage('privacy');
      else if (window.location.pathname === '/terms-and-conditions') setLegalPage('terms');
      else setLegalPage(null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openLegalPage = (doc: 'privacy' | 'terms') => {
    const targetPath = doc === 'privacy' ? '/privacy-policy' : '/terms-and-conditions';
    window.history.pushState({}, '', targetPath);
    setLegalPage(doc);
    setIsProfilePage(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProfilePage = () => {
    window.history.pushState({}, '', '/profile');
    setIsProfilePage(true);
    setLegalPage(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openHomePage = () => {
    window.history.pushState({}, '', '/');
    setLegalPage(null);
    setIsProfilePage(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const loadCounselors = useCallback(async () => {
    const active = await fetchActiveCounselors();
    setCounselors(active);

    const pathMatch = window.location.pathname.match(/^\/counselor\/([^/]+)\/?$/i);
    const slugParam =
      (pathMatch ? decodeURIComponent(pathMatch[1]) : null) ||
      new URLSearchParams(window.location.search).get('counselor');
    if (slugParam) {
      const matched = active.find((c) => c.slug === slugParam);
      if (matched) {
        setSelectedCounselorId(matched.id);
        if (pathMatch) {
          setTimeout(() => {
            document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
          }, 250);
        }
      }
    }
  }, []);

  useEffect(() => {
    void loadCounselors();
    const onFocus = () => {
      void loadCounselors();
    };
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, [loadCounselors]);

  // Liquid Scroll Progress Indicator (smoothDamp)
  useEffect(() => {
    const bar = progressBarRef.current;
    if (!bar || prefersReducedMotion()) return;

    let curP = 0;
    let targetP = 0;
    const velP = { val: 0 };
    let rafId = 0;
    let lastTime = performance.now();

    const onScroll = () => {
      const top = window.scrollY || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      targetP = height > 0 ? (top / height) * 100 : 0;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 1 / 30);
      lastTime = now;
      curP = smoothDamp(curP, targetP, velP, 0.08, 600, dt);
      bar.style.width = `${clamp(curP, 0, 100).toFixed(2)}%`;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCompassSelect = (path: CompassPath) => {
    setSelectedService(path.recommendedService);
    setSelectedFocusPillar(path.pillTitle);
    setSelectedAudience(path.defaultAudience);
    scrollToSection('book');
  };

  const handleServiceSelect = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
  };

  const handleCounselorSelect = (counselor: Counselor) => {
    setSelectedCounselorId(counselor.id);
    scrollToSection('book');
  };

  return (
    <div className="min-h-[100dvh] bg-[var(--bg-canvas)] text-[var(--ink-primary)]">

      {!legalPage && !isProfilePage && (
        <Navbar
          onScheduleClick={() => {
            scrollToSection('book');
          }}
          authUser={authUser}
          onOpenPortal={openProfilePage}
        />
      )}

      {isProfilePage && authUser ? (
        <ClientProfilePage
          user={authUser}
          appointments={appointments}
          onBack={openHomePage}
          onSignOut={() => void handleSignOut()}
          onBookNew={() => {
            openHomePage();
            setTimeout(() => scrollToSection('book'), 80);
          }}
          onUserUpdated={setAuthUser}
        />
      ) : legalPage ? (
        <LegalPage
          docType={legalPage}
          onBack={openHomePage}
          onSwitchDoc={openLegalPage}
        />
      ) : (
      <main>
        <Hero
          counselors={counselors}
          onScheduleClick={() => scrollToSection('book')}
          onExploreCompass={() => scrollToSection('compass')}
        />


        <ClarityCompass onSelectPath={handleCompassSelect} />

        <ServicesSection
          selectedService={selectedService}
          onSelectService={handleServiceSelect}
        />

        <CounselorsSection
          counselors={counselors}
          selectedCounselorId={selectedCounselorId}
          onSelectCounselor={handleCounselorSelect}
        />

        <BookingSection
          counselors={counselors}
          selectedService={selectedService}
          onChangeService={setSelectedService}
          selectedCounselorId={selectedCounselorId}
          onChangeCounselorId={setSelectedCounselorId}
          selectedFocusPillar={selectedFocusPillar}
          onChangeFocusPillar={setSelectedFocusPillar}
          selectedAudience={selectedAudience}
          onChangeAudience={setSelectedAudience}
        />
      </main>
      )}

      <VisitAndFooter onOpenLegal={openLegalPage} />

      <MobileStickyBar onScheduleClick={() => scrollToSection('book')} />
    </div>
  );
}

export default App;
