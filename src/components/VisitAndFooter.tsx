import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CENTER_INFO } from '../data/aarohanContent';

interface VisitAndFooterProps {
  onOpenLegal?: (doc: 'privacy' | 'terms') => void;
}

export function VisitAndFooter({ onOpenLegal }: VisitAndFooterProps) {
  return (
    <>
      <section id="visit" className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 rounded-[1.75rem] border border-[var(--border-hairline)] bg-[#EDF5FF] p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
                Visit Aarohan Center in Palghar West
              </h2>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                Walk in for an in-person consultation or reach out by phone and WhatsApp to arrange an online session from anywhere.
              </p>

              <div className="mt-6 space-y-3.5 text-sm text-[var(--ink-primary)]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FF8E16]" strokeWidth={1.9} aria-hidden="true" />
                  <span className="font-medium leading-relaxed">{CENTER_INFO.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-[#1669D9]" strokeWidth={1.9} aria-hidden="true" />
                  <a href={CENTER_INFO.phoneHref} className="font-semibold hover:text-[#1669D9] tabular-nums">
                    {CENTER_INFO.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-[#1669D9]" strokeWidth={1.9} aria-hidden="true" />
                  <a href={`mailto:${CENTER_INFO.email}`} className="font-medium hover:text-[#1669D9]">
                    {CENTER_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <a
                href={CENTER_INFO.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="aarohan-btn flex items-center justify-between rounded-2xl border border-[var(--border-hairline)] bg-white px-5 py-4 text-sm font-semibold text-[var(--ink-primary)] shadow-xs hover:border-[#1669D9]/50"
              >
                <span>Open Directions on Google Maps</span>
                <ArrowUpRight className="h-4.5 w-4.5 text-[#1669D9]" strokeWidth={2} aria-hidden="true" />
              </a>

              <a
                href={`${CENTER_INFO.whatsappHref}?text=${encodeURIComponent(
                  'Namaste Aarohan Counselling Center, I would like to inquire about scheduling a counselling session.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="aarohan-btn flex items-center justify-between rounded-2xl bg-[#062357] px-5 py-4 text-sm font-semibold text-white shadow-sm hover:bg-[#0B357E]"
              >
                <span className="flex items-center gap-2.5">
                  <MessageCircle className="h-4.5 w-4.5 text-[#FF941A]" strokeWidth={2} aria-hidden="true" />
                  <span>Chat directly on WhatsApp</span>
                </span>
                <ArrowUpRight className="h-4.5 w-4.5 text-[#FF941A]" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#04183D] pb-32 pt-12 text-white md:pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 border-b border-white/12 pb-8 md:flex-row md:items-center">
            <div className="flex items-center gap-3.5">
              <img
                src="/assets/aarohan-emblem-light.png"
                alt="Aarohan emblem"
                width={44}
                height={36}
                className="h-10 w-auto shrink-0 object-contain"
              />
              <span className="h-8 w-px bg-white/20" aria-hidden="true" />
              <div>
                <img
                  src="/assets/aarohan-wordmark-light.png"
                  alt="Aarohan"
                  width={136}
                  height={20}
                  className="h-4.5 w-auto object-contain object-left"
                />
                <p className="mt-1 text-xs text-blue-200/85">{CENTER_INFO.tagline}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-sm text-blue-100/90">
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  if (onOpenLegal) {
                    e.preventDefault();
                    onOpenLegal('privacy');
                  }
                }}
                className="cursor-pointer transition-colors hover:text-white"
              >
                Privacy Policy
              </a>
              <a
                href="/terms-and-conditions"
                onClick={(e) => {
                  if (onOpenLegal) {
                    e.preventDefault();
                    onOpenLegal('terms');
                  }
                }}
                className="cursor-pointer transition-colors hover:text-white"
              >
                Terms &amp; Conditions
              </a>
            </div>
          </div>

          <div className="mt-7 flex flex-col items-start justify-between gap-3 text-xs text-blue-200/75 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Aarohan Counselling &amp; Guidance Center, Palghar West.</p>
            <a
              href="https://webyodas.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-blue-200/25 bg-white/5 px-3 py-1 text-blue-100/85 underline decoration-blue-200/45 underline-offset-4 transition-colors duration-200 hover:border-blue-200/50 hover:bg-white/10 hover:text-white"
            >
              <span>Website by WebYodas</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
