import { useState } from 'react';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, X } from 'lucide-react';
import { CENTER_INFO } from '../data/aarohanContent';

export function VisitAndFooter() {
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);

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
              <button
                type="button"
                onClick={() => setLegalDoc('privacy')}
                className="cursor-pointer transition-colors hover:text-white"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc('terms')}
                className="cursor-pointer transition-colors hover:text-white"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>

          <div className="mt-7 flex flex-col items-start justify-between gap-3 text-xs text-blue-200/75 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Aarohan Counselling &amp; Guidance Center, Palghar West.</p>
            <a
              href="https://webyodas.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-200/55 transition-colors duration-200 hover:text-blue-100"
            >
              Website by WebYodas
            </a>
          </div>
        </div>
      </footer>

      {legalDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#062357]/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setLegalDoc(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#062357]/12 bg-white p-6 text-[#062357] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#062357]/10 pb-4">
              <div>
                <h3 id="legal-modal-title" className="font-display text-xl font-bold text-[#062357]">
                  {legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
                </h3>
                <p className="mt-1 text-xs text-[#526A92]">
                  Aarohan Counselling &amp; Guidance Center, Palghar West
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                aria-label="Close"
                className="rounded-xl border border-[#062357]/12 bg-[#F6FAFF] p-2 text-[#526A92] hover:text-[#062357]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {legalDoc === 'privacy' ? (
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#2B436E]">
                <p>
                  Aarohan Counselling &amp; Guidance Center respects your privacy and handles all personal and
                  counselling inquiry details with strict confidentiality.
                </p>
                <div>
                  <h4 className="font-bold text-[#062357]">1. Information We Collect</h4>
                  <p className="mt-1">
                    When you submit an appointment request, we collect your name, phone number, optional email
                    address, who the session is for (child, student, parent, or adult), preferred counsellor,
                    session mode, preferred date/time slot, and any notes you choose to share.
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-[#062357]">2. How We Use Your Information</h4>
                  <p className="mt-1">
                    Your details are used solely to schedule, confirm, and conduct your counselling session and
                    to follow up via phone or WhatsApp regarding your appointment. We never sell, rent, or
                    share your personal data with third-party marketers.
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-[#062357]">3. Confidentiality &amp; Data Requests</h4>
                  <p className="mt-1">
                    All session discussions and inquiry records are kept confidential. You may request access
                    to, correction of, or deletion of your inquiry data at any time by contacting{' '}
                    <a href={`mailto:${CENTER_INFO.email}`} className="font-semibold text-[#1669D9] underline">
                      {CENTER_INFO.email}
                    </a>{' '}
                    or calling {CENTER_INFO.phoneDisplay}.
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#2B436E]">
                <p>
                  By booking a session or using this website, you agree to the following terms for Aarohan
                  Counselling &amp; Guidance Center.
                </p>
                <div>
                  <h4 className="font-bold text-[#062357]">1. Appointments &amp; Rescheduling</h4>
                  <p className="mt-1">
                    Submitting the booking form is an appointment request. Our team will confirm your exact
                    slot via phone or WhatsApp. Please notify us in advance if you need to reschedule or cancel.
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-[#062357]">2. Scope of Counselling</h4>
                  <p className="mt-1">
                    Aarohan provides child, student, career, parent, and overseas education counselling and
                    guidance. Our services are not a substitute for emergency medical or psychiatric crisis care.
                    In an immediate emergency, please contact local emergency services or a medical hospital.
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-[#062357]">3. Minors &amp; Parental Consent</h4>
                  <p className="mt-1">
                    Bookings for children or school students under 18 should be made with the knowledge and
                    consent of a parent or legal guardian.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
