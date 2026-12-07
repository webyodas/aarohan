import { ArrowLeft } from 'lucide-react';
import { CENTER_INFO } from '../data/aarohanContent';

interface LegalPageProps {
  docType: 'privacy' | 'terms';
  onBack: () => void;
  onSwitchDoc: (doc: 'privacy' | 'terms') => void;
}

export function LegalPage({ docType, onBack, onSwitchDoc }: LegalPageProps) {
  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] pb-24 pt-6 text-[var(--ink-primary)] sm:pt-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-white px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] shadow-xs transition-colors hover:border-[#1669D9]/45 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            <span>Back to Aarohan Home</span>
          </button>

          <div className="inline-flex rounded-xl border border-[var(--border-hairline)] bg-white p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => onSwitchDoc('privacy')}
              className={`rounded-lg px-3 py-1.5 transition-colors ${
                docType === 'privacy'
                  ? 'bg-[#062357] text-white'
                  : 'text-[var(--ink-secondary)] hover:text-[#062357]'
              }`}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onSwitchDoc('terms')}
              className={`rounded-lg px-3 py-1.5 transition-colors ${
                docType === 'terms'
                  ? 'bg-[#062357] text-white'
                  : 'text-[var(--ink-secondary)] hover:text-[#062357]'
              }`}
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>

        <article className="mt-6 rounded-[1.75rem] border border-[var(--border-hairline)] bg-white p-6 shadow-xs sm:p-10">
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#062357] sm:text-4xl">
            {docType === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
          </h1>
          <p className="mt-2 text-xs font-medium text-[#526A92] sm:text-sm">
            Aarohan Counselling &amp; Guidance Center · Palghar West
          </p>

          {docType === 'privacy' ? (
            <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#2B436E] sm:text-base">
              <p>
                Aarohan Counselling &amp; Guidance Center respects your privacy and handles all personal and
                counselling inquiry details with strict confidentiality.
              </p>
              <section>
                <h2 className="font-display text-lg font-bold text-[#062357]">1. Information We Collect</h2>
                <p className="mt-1.5">
                  When you submit an appointment request, we collect your name, phone number, optional email
                  address, who the session is for (child, student, parent, or adult), preferred counsellor,
                  session mode, preferred date/time slot, and any notes you choose to share.
                </p>
              </section>
              <section>
                <h2 className="font-display text-lg font-bold text-[#062357]">2. How We Use Your Information</h2>
                <p className="mt-1.5">
                  Your details are used solely to schedule, confirm, and conduct your counselling session and
                  to follow up via phone or WhatsApp regarding your appointment. We never sell, rent, or
                  share your personal data with third-party marketers.
                </p>
              </section>
              <section>
                <h2 className="font-display text-lg font-bold text-[#062357]">
                  3. Confidentiality &amp; Data Requests
                </h2>
                <p className="mt-1.5">
                  All session discussions and inquiry records are kept confidential. You may request access
                  to, correction of, or deletion of your inquiry data at any time by contacting{' '}
                  <a href={`mailto:${CENTER_INFO.email}`} className="font-semibold text-[#1669D9] underline">
                    {CENTER_INFO.email}
                  </a>{' '}
                  or calling {CENTER_INFO.phoneDisplay}.
                </p>
              </section>
            </div>
          ) : (
            <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#2B436E] sm:text-base">
              <p>
                By booking a session or using this website, you agree to the following terms for Aarohan
                Counselling &amp; Guidance Center.
              </p>
              <section>
                <h2 className="font-display text-lg font-bold text-[#062357]">
                  1. Appointments &amp; Rescheduling
                </h2>
                <p className="mt-1.5">
                  Submitting the booking form is an appointment request. Our team will confirm your exact
                  slot via phone or WhatsApp. Please notify us in advance if you need to reschedule or cancel.
                </p>
              </section>
              <section>
                <h2 className="font-display text-lg font-bold text-[#062357]">2. Scope of Counselling</h2>
                <p className="mt-1.5">
                  Aarohan provides child, student, career, parent, and overseas education counselling and
                  guidance. Our services are not a substitute for emergency medical or psychiatric crisis care.
                  In an immediate emergency, please contact local emergency services or a medical hospital.
                </p>
              </section>
              <section>
                <h2 className="font-display text-lg font-bold text-[#062357]">
                  3. Minors &amp; Parental Consent
                </h2>
                <p className="mt-1.5">
                  Bookings for children or school students under 18 should be made with the knowledge and
                  consent of a parent or legal guardian.
                </p>
              </section>
            </div>
          )}
        </article>
      </div>
    </main>
  );
}
