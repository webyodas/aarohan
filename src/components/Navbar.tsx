import { useEffect, useState } from 'react';
import { ArrowUpRight, MessageCircle, Phone, User } from 'lucide-react';
import { CENTER_INFO } from '../data/aarohanContent';
import type { AuthUser } from './ClientPortalModal';

interface NavbarProps {
  onScheduleClick: () => void;
  authUser?: AuthUser | null;
  onOpenPortal?: () => void;
}

const MENU_ITEMS = [
  { href: '#compass', label: 'Focus Journey', sub: 'Find the clarity path that fits right now' },
  { href: '#services', label: 'Counselling Services', sub: 'Child, student, career, parent & overseas' },
  { href: '#counselors', label: 'Meet Your Counsellor', sub: 'Consultations with Prahlad Rawal' },
  { href: '#book', label: 'Request Appointment', sub: 'Choose counsellor, format & preferred slot' },
  { href: '#visit', label: 'Palghar West Center', sub: 'Directions, timings & direct contact' },
];

export function Navbar({ onScheduleClick, authUser, onOpenPortal }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    if (menuOpen) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavigate = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[#F7FBFF]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="flex min-w-0 items-center gap-3 rounded-xl py-1"
            aria-label="Aarohan Counselling Center Home"
          >
            <img
              src="/assets/aarohan-emblem.png"
              alt="Aarohan emblem"
              width={44}
              height={36}
              className="h-9 w-auto shrink-0 object-contain sm:h-10"
            />
            <span className="h-8 w-px shrink-0 bg-[#062357]/20" aria-hidden="true" />
            <div className="flex min-w-0 flex-col">
              <img
                src="/assets/aarohan-wordmark-dark.png"
                alt="Aarohan"
                width={136}
                height={20}
                className="h-4 w-auto max-w-[122px] object-contain object-left sm:h-5 sm:max-w-[152px]"
              />
              <span className="mt-0.5 truncate text-[11px] font-medium text-[var(--ink-muted)] sm:text-xs">
                {CENTER_INFO.tagline}
              </span>
            </div>
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            {authUser ? (
              <button
                type="button"
                onClick={onOpenPortal}
                aria-label={`${authUser.name} profile`}
                className="aarohan-btn inline-flex items-center gap-2 rounded-full border border-[#062357]/15 bg-white p-1 text-xs font-bold text-[#062357] shadow-xs hover:border-[#1669D9]/45 sm:pl-1.5 sm:pr-3.5 sm:text-sm"
              >
                {authUser.picture ? (
                  <img
                    src={authUser.picture}
                    alt={authUser.name}
                    className="h-8 w-8 rounded-full object-cover sm:h-7 sm:w-7"
                  />
                ) : (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EAF3FF] text-[#1669D9] sm:h-7 sm:w-7">
                    <User className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                  </span>
                )}
                <span className="hidden max-w-[120px] truncate sm:inline">
                  {authUser.name.split(' ')[0]}
                </span>
              </button>
            ) : (
              <a
                href="/api/auth/google"
                className="aarohan-btn inline-flex items-center gap-2 rounded-full border border-[#062357]/15 bg-white px-3.5 py-2 text-xs font-bold text-[#062357] shadow-xs hover:border-[#1669D9]/45 sm:text-sm"
              >
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
                  <path fill="#34A853" d="M12 24c3.3 0 6.08-1.09 8.11-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.23 1.18-3.25 0-6-2.19-6.98-5.14H1.04v3.14C3.05 21.17 7.21 24 12 24z" />
                  <path fill="#FBBC05" d="M5.02 14.03c-.25-.74-.39-1.53-.39-2.34s.14-1.6.39-2.34V6.21H1.04C.38 7.52 0 9 0 10.69s.38 3.17 1.04 4.48l3.98-1.14z" />
                  <path fill="#EA4335" d="M12 4.75c1.79 0 3.4.62 4.67 1.83l3.5-3.5C18.07 1.19 15.3 0 12 0 7.21 0 3.05 2.83 1.04 6.21l3.98 3.14c.98-2.95 3.73-5.14 6.98-5.14z" />
                </svg>
                <span>Sign In</span>
              </a>
            )}

            <button
              type="button"
              onClick={onScheduleClick}
              className="aarohan-btn group hidden items-center gap-2 rounded-full bg-[#062357] py-1.5 pl-4 pr-1.5 text-sm font-semibold text-white shadow-sm hover:bg-[#0B357E] active:scale-[0.98] sm:inline-flex"
            >
              <span>Schedule</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF941A] text-[#062357] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="aarohan-btn relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-white text-[var(--ink-primary)] hover:border-[#1669D9]/45 hover:bg-[#EAF3FF]/60"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="site-drawer"
            >
              <span className="relative h-4 w-5" aria-hidden="true">
                <span
                  className={`absolute left-0 block h-0.5 w-5 rounded-full bg-[#062357] transition-transform duration-300 ${
                    menuOpen ? 'top-[7px] rotate-45' : 'top-[2px] rotate-0'
                  }`}
                />
                <span
                  className={`absolute left-0 top-[7px] block h-0.5 w-5 rounded-full bg-[#062357] transition-opacity duration-200 ${
                    menuOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`absolute left-0 block h-0.5 w-5 rounded-full bg-[#062357] transition-transform duration-300 ${
                    menuOpen ? 'top-[7px] -rotate-45' : 'top-[12px] rotate-0'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Clean Slide-Over Navigation Drawer (Desktop & Mobile) */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#062357]/35 backdrop-blur-xs"
          onClick={() => setMenuOpen(false)}
        >
          <aside
            id="site-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto overscroll-contain bg-[#F7FBFF] p-6 shadow-2xl sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-5">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/assets/aarohan-emblem.png"
                    alt="Aarohan"
                    width={36}
                    height={29}
                    className="h-8 w-auto object-contain"
                  />
                  <span className="font-display text-lg font-bold text-[var(--ink-primary)]">
                    Navigation
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="aarohan-btn rounded-full border border-[var(--border-hairline)] bg-white px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:bg-[#EAF3FF]"
                >
                  Close
                </button>
              </div>

              <nav className="mt-6 space-y-2" aria-label="Menu links">
                {MENU_ITEMS.map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => handleNavigate(item.href)}
                    className="aarohan-card group flex w-full items-center justify-between gap-4 rounded-2xl border border-transparent bg-white px-4 py-3.5 text-left hover:border-[#1669D9]/30 hover:bg-[#EAF3FF]/60"
                  >
                    <div>
                      <span className="font-display block text-base font-bold text-[var(--ink-primary)]">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-[var(--ink-muted)]">
                        {item.sub}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="h-4.5 w-4.5 shrink-0 text-[#1669D9] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </nav>
            </div>

            <div className="mt-8 space-y-3 border-t border-[var(--border-hairline)] pt-5">
              <a
                href={CENTER_INFO.phoneHref}
                className="aarohan-btn flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-hairline)] bg-white px-5 py-3 text-sm font-semibold text-[var(--ink-primary)] tabular-nums hover:border-[#1669D9]/45"
              >
                <Phone className="h-4 w-4 text-[#1669D9]" strokeWidth={1.9} aria-hidden="true" />
                <span>Call {CENTER_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`${CENTER_INFO.whatsappHref}?text=${encodeURIComponent(
                  'Namaste Aarohan Counselling Center, I would like to inquire about a session.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="aarohan-btn flex w-full items-center justify-center gap-2 rounded-full bg-[#062357] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0B357E]"
              >
                <MessageCircle className="h-4 w-4 text-[#FF941A]" strokeWidth={1.9} aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
