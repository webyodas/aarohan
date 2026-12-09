import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  MessageCircle,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {
  CENTER_INFO,
  SEEKING_FOR_OPTIONS,
  SERVICES,
  SESSION_MODES,
  TIME_SLOTS,
} from '../data/aarohanContent';
import { submitAppointmentLead } from '../services/api';
import type { Counselor, CreatedLead } from '../types';

interface BookingSectionProps {
  counselors: Counselor[];
  selectedService: string;
  onChangeService: (value: string) => void;
  selectedCounselorId: number | null;
  onChangeCounselorId: (id: number | null) => void;
  selectedFocusPillar: string;
  onChangeFocusPillar: (pillar: string) => void;
  selectedAudience: string;
  onChangeAudience: (audience: string) => void;
}

export function BookingSection({
  counselors,
  selectedService,
  onChangeService,
  selectedCounselorId,
  onChangeCounselorId,
  selectedFocusPillar,
  onChangeFocusPillar,
  selectedAudience,
  onChangeAudience,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [ageOrGrade, setAgeOrGrade] = useState('');
  const [sessionMode, setSessionMode] = useState(SESSION_MODES[0]);
  const [preferredDate, setPreferredDate] = useState('');
  const dateInputRef = useRef<HTMLInputElement>(null);
  const [preferredSlot, setPreferredSlot] = useState(TIME_SLOTS[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedLead, setConfirmedLead] = useState<CreatedLead | null>(null);
  const [authUser, setAuthUser] = useState<{
    id: number;
    name: string;
    email: string;
    picture?: string;
    phone?: string;
    seeking_for?: string;
    student_age_or_grade?: string;
  } | null>(null);
  const [myAppointments, setMyAppointments] = useState<
    Array<{
      id: number;
      reference_code: string;
      service_requested: string;
      counselor_name: string;
      preferred_date: string;
      preferred_slot: string;
      status: string;
    }>
  >([]);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.user) {
          setAuthUser(data.user);
          setMyAppointments(data.appointments || []);
          setName((prev) => prev || data.user.name || '');
          setEmail((prev) => prev || data.user.email || '');
          setPhone((prev) => prev || data.user.phone || '');
          setAgeOrGrade((prev) => prev || data.user.student_age_or_grade || '');
          if (data.user.seeking_for) {
            onChangeAudience(data.user.seeking_for);
          }
        }
      })
      .catch(() => {});
  }, []);

  const handleSignOut = async () => {
    await fetch('/api/auth/me', { method: 'DELETE' }).catch(() => {});
    setAuthUser(null);
    setMyAppointments([]);
  };

  const todayIso = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (counselors.length === 1) {
      onChangeCounselorId(counselors[0].id);
    } else if (
      selectedCounselorId !== null &&
      !counselors.some((c) => c.id === selectedCounselorId)
    ) {
      onChangeCounselorId(counselors[0]?.id ?? null);
    }
  }, [counselors, selectedCounselorId, onChangeCounselorId]);

  const activeCounselor =
    selectedCounselorId === null
      ? null
      : counselors.find((c) => c.id === selectedCounselorId) || counselors[0] || null;

  const chosenCounselorName = activeCounselor ? activeCounselor.name : 'First Available Counsellor';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');
    if (cleanName.length < 2) {
      setErrorMsg('Please enter your full name so our desk knows how to address you.');
      return;
    }
    if (digitsOnly.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile or WhatsApp number.');
      return;
    }

    setSubmitting(true);
    const result = await submitAppointmentLead({
      name: cleanName,
      phone: phone.trim(),
      email: email.trim(),
      seeking_for: selectedAudience,
      student_age_or_grade: ageOrGrade.trim(),
      service_requested: selectedService,
      focus_pillar: selectedFocusPillar,
      counselor_id: activeCounselor ? activeCounselor.id : null,
      counselor_name: chosenCounselorName,
      session_mode: sessionMode,
      preferred_date: preferredDate,
      preferred_slot: preferredSlot,
      message: message.trim(),
    });
    setSubmitting(false);

    if (result.success && result.lead) {
      setConfirmedLead(result.lead);
    } else {
      setErrorMsg(result.error || 'Unable to submit right now. Please try WhatsApp or call.');
    }
  };

  const resetForm = () => {
    setConfirmedLead(null);
    setName('');
    setPhone('');
    setEmail('');
    setAgeOrGrade('');
    setMessage('');
    setErrorMsg('');
    onChangeFocusPillar('');
  };

  const buildWhatsAppBookingLink = (lead: CreatedLead) => {
    const text = [
      `Namaste Aarohan Team, I just submitted an appointment request (${lead.reference_code}).`,
      `Name: ${lead.name}`,
      `Counselling For: ${lead.seeking_for}${lead.student_age_or_grade ? ` (${lead.student_age_or_grade})` : ''}`,
      `Service: ${lead.service_requested}`,
      `Preferred Counsellor: ${lead.counselor_name}`,
      `Mode: ${lead.session_mode}`,
      lead.preferred_date
        ? `Preferred Date: ${lead.preferred_date} (${lead.preferred_slot})`
        : `Preferred Time: ${lead.preferred_slot}`,
    ].join('\n');
    return `${CENTER_INFO.whatsappHref}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="book" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-[var(--border-hairline)] bg-white p-5 shadow-xl shadow-[#062357]/6 sm:p-8 lg:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF3E4] px-3.5 py-1 text-xs font-semibold text-[#B94E00]">
                <Calendar className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                <span>Consultation Request</span>
              </span>

              <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
                Schedule your session
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                Choose your focus area, select a counsellor, and pick an in-person or online time window. Our Palghar desk confirms your slot promptly.
              </p>

              <div className="mt-6 rounded-2xl border border-[#1669D9]/18 bg-[#F2F7FF] p-5">
                <p className="text-xs font-semibold text-[#1669D9]">Session Summary</p>
                <dl className="mt-3 space-y-2.5 text-sm">
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-[var(--ink-muted)]">Focus Area</dt>
                    <dd className="text-right font-semibold text-[var(--ink-primary)]">
                      {selectedService}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-[var(--ink-muted)]">Counsellor</dt>
                    <dd className="text-right font-semibold text-[var(--ink-primary)]">
                      {chosenCounselorName}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-[var(--ink-muted)]">Format</dt>
                    <dd className="text-right font-medium text-[var(--ink-secondary)]">
                      {sessionMode}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 space-y-3 text-sm text-[var(--ink-secondary)]">
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4.5 w-4.5 shrink-0 text-[#1669D9]" strokeWidth={1.8} aria-hidden="true" />
                  <span>{CENTER_INFO.hours}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <UserCheck className="h-4.5 w-4.5 shrink-0 text-[#FF8E16]" strokeWidth={1.8} aria-hidden="true" />
                  <span>100% private and supportive conversations</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              {confirmedLead ? (
                <div
                  className="rounded-3xl border border-emerald-200 bg-[#F4FBF7] p-6 sm:p-8"
                  aria-live="polite"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white">
                    <CheckCircle2 className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
                  </div>

                  <p className="mt-4 text-xs font-semibold text-emerald-800 tabular-nums">
                    Booking Reference: {confirmedLead.reference_code}
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-bold text-[var(--ink-primary)]">
                    Appointment request received
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                    Thank you, <strong className="font-semibold text-[var(--ink-primary)]">{confirmedLead.name}</strong>. Your inquiry for{' '}
                    <strong className="font-semibold text-[var(--ink-primary)]">{confirmedLead.service_requested}</strong> with{' '}
                    <strong className="font-semibold text-[var(--ink-primary)]">{confirmedLead.counselor_name}</strong> has been saved for our team.
                  </p>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppBookingLink(confirmedLead)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="aarohan-btn inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-4.5 w-4.5" strokeWidth={1.9} aria-hidden="true" />
                      <span>Confirm Immediately on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="aarohan-btn inline-flex items-center justify-center rounded-full border border-[var(--border-hairline)] bg-white px-5 py-3 text-sm font-semibold text-[var(--ink-primary)] hover:bg-[#EAF3FF]"
                    >
                      Schedule Another Session
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div>
                    <label className="block text-sm font-semibold text-[var(--ink-primary)]">
                      Who is this session for?
                    </label>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {SEEKING_FOR_OPTIONS.map((option) => {
                        const active = selectedAudience === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => onChangeAudience(option)}
                            className={`aarohan-btn rounded-full border px-3.5 py-2 text-xs font-semibold sm:text-sm ${
                              active
                                ? 'border-[#062357] bg-[#062357] text-white'
                                : 'border-[var(--border-hairline)] bg-[#F7FBFF] text-[var(--ink-secondary)] hover:border-[#1669D9]/50'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[var(--border-hairline)] bg-[#F7FBFF] p-4">
                    {authUser ? (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            {authUser.picture ? (
                              <img
                                src={authUser.picture}
                                alt={authUser.name}
                                className="h-9 w-9 rounded-full border border-[#062357]/15 object-cover"
                              />
                            ) : null}
                            <div>
                              <p className="text-sm font-bold text-[#062357]">{authUser.name}</p>
                              <p className="text-xs text-[#526A92]">{authUser.email}</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => void handleSignOut()}
                            className="rounded-lg border border-[#062357]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#526A92] hover:text-rose-700"
                          >
                            Sign out
                          </button>
                        </div>

                        {myAppointments.length > 0 && (
                          <div className="border-t border-[#062357]/10 pt-3">
                            <p className="text-xs font-bold text-[#062357]">
                              Your Previous Appointments ({myAppointments.length})
                            </p>
                            <div className="mt-2 space-y-1.5">
                              {myAppointments.slice(0, 3).map((apt) => (
                                <div
                                  key={apt.id}
                                  className="flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 text-xs"
                                >
                                  <span className="truncate font-semibold text-[#062357]">
                                    {apt.reference_code} · {apt.service_requested}
                                  </span>
                                  <span className="shrink-0 rounded-full bg-[#EAF3FF] px-2 py-0.5 font-semibold text-[#1669D9]">
                                    {apt.status}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="text-xs font-bold text-[#062357]">
                            Returning visitor or want to save your details?
                          </p>
                          <p className="text-xs text-[#526A92]">
                            Sign in with Google to auto-fill your profile and view your appointments.
                          </p>
                        </div>
                        <a
                          href="/api/auth/google"
                          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#062357]/15 bg-white px-4 py-2 text-xs font-bold text-[#062357] shadow-xs transition-colors hover:border-[#1669D9]/45"
                        >
                          <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                            <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
                            <path fill="#34A853" d="M12 24c3.3 0 6.08-1.09 8.11-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.23 1.18-3.25 0-6-2.19-6.98-5.14H1.04v3.14C3.05 21.17 7.21 24 12 24z" />
                            <path fill="#FBBC05" d="M5.02 14.03c-.25-.74-.39-1.53-.39-2.34s.14-1.6.39-2.34V6.21H1.04C.38 7.52 0 9 0 10.69s.38 3.17 1.04 4.48l3.98-1.14z" />
                            <path fill="#EA4335" d="M12 4.75c1.79 0 3.4.62 4.67 1.83l3.5-3.5C18.07 1.19 15.3 0 12 0 7.21 0 3.05 2.83 1.04 6.21l3.98 3.14c.98-2.95 3.73-5.14 6.98-5.14z" />
                          </svg>
                          <span>Continue with Google</span>
                        </a>
                      </div>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="service-select"
                      className="block text-sm font-semibold text-[var(--ink-primary)]"
                    >
                      Counselling Area
                    </label>
                    <select
                      id="service-select"
                      name="service_requested"
                      value={selectedService}
                      onChange={(e) => onChangeService(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[var(--border-hairline)] bg-[#F7FBFF] px-4 py-3 text-sm font-medium text-[var(--ink-primary)]"
                    >
                      {SERVICES.map((srv) => (
                        <option key={srv.id} value={srv.title}>
                          {srv.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="block text-sm font-semibold text-[var(--ink-primary)]">
                        Choose Your Counsellor
                      </label>
                      <span className="text-xs text-[var(--ink-muted)]">
                        {counselors.length === 1
                          ? '1 active counsellor available'
                          : `${counselors.length} active counsellors available`}
                      </span>
                    </div>

                    <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {counselors.map((counselor) => {
                        const checked = selectedCounselorId === counselor.id;
                        return (
                          <button
                            key={counselor.id}
                            type="button"
                            onClick={() => onChangeCounselorId(counselor.id)}
                            aria-pressed={checked}
                            className={`aarohan-card flex items-start gap-3 rounded-2xl border p-3.5 text-left ${
                              checked
                                ? 'border-[#1669D9] bg-[#EAF3FF] ring-1 ring-[#1669D9]'
                                : 'border-[var(--border-hairline)] bg-[#F7FBFF] hover:border-[#1669D9]/45'
                            }`}
                          >
                            <span
                              className="font-display flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white"
                              style={{ backgroundColor: counselor.avatar_color || '#062357' }}
                              aria-hidden="true"
                            >
                              {counselor.name
                                .split(' ')
                                .slice(0, 2)
                                .map((n) => n[0])
                                .join('')}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className="truncate text-sm font-bold text-[var(--ink-primary)]">
                                  {counselor.name}
                                </span>
                                {checked && (
                                  <CheckCircle2
                                    className="h-4 w-4 shrink-0 text-[#1669D9]"
                                    strokeWidth={2.2}
                                    aria-hidden="true"
                                  />
                                )}
                              </div>
                              <p className="mt-0.5 truncate text-xs text-[var(--ink-secondary)]">
                                {counselor.role}
                              </p>
                              <p className="mt-1 text-[11px] font-semibold text-emerald-700">
                                {counselor.availability_status}
                              </p>
                            </div>
                          </button>
                        );
                      })}

                      {counselors.length > 1 && (
                        <button
                          type="button"
                          onClick={() => onChangeCounselorId(null)}
                          aria-pressed={selectedCounselorId === null}
                          className={`aarohan-card flex items-center gap-3 rounded-2xl border p-3.5 text-left ${
                            selectedCounselorId === null
                              ? 'border-[#1669D9] bg-[#EAF3FF] ring-1 ring-[#1669D9]'
                              : 'border-[var(--border-hairline)] bg-[#F7FBFF] hover:border-[#1669D9]/45'
                          }`}
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF941A] text-[#062357]">
                            <Sparkles className="h-4.5 w-4.5" strokeWidth={2} aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <span className="block text-sm font-bold text-[var(--ink-primary)]">
                              First Available Counsellor
                            </span>
                            <span className="block text-xs text-[var(--ink-secondary)]">
                              Match earliest open slot
                            </span>
                          </div>
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="session-mode"
                        className="block text-sm font-semibold text-[var(--ink-primary)]"
                      >
                        Session Format
                      </label>
                      <select
                        id="session-mode"
                        name="session_mode"
                        value={sessionMode}
                        onChange={(e) => setSessionMode(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[var(--border-hairline)] bg-[#F7FBFF] px-4 py-3 text-sm font-medium text-[var(--ink-primary)]"
                      >
                        {SESSION_MODES.map((mode) => (
                          <option key={mode} value={mode}>
                            {mode}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="preferred-date"
                        className="block text-sm font-semibold text-[var(--ink-primary)]"
                      >
                        Preferred Date
                      </label>
                      <div className="relative mt-2">
                        <div className="flex w-full items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[#F7FBFF] px-4 py-3 text-sm font-medium tabular-nums">
                          <span className={preferredDate ? 'text-[var(--ink-primary)]' : 'text-[var(--ink-muted)]'}>
                            {preferredDate
                              ? preferredDate.split('-').reverse().join('/')
                              : 'DD/MM/YYYY'}
                          </span>
                          <Calendar className="h-4 w-4 text-[#1669D9]" aria-hidden="true" />
                        </div>
                        <input
                          ref={dateInputRef}
                          id="preferred-date"
                          name="preferred_date"
                          type="date"
                          min={todayIso}
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          onClick={() => {
                            try {
                              dateInputRef.current?.showPicker?.();
                            } catch {
                              // Fallback to native focus
                            }
                          }}
                          aria-label="Preferred Date (DD/MM/YYYY)"
                          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[var(--ink-primary)]">
                      Preferred Time Window
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {TIME_SLOTS.map((slot) => {
                        const active = preferredSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setPreferredSlot(slot)}
                            className={`aarohan-btn rounded-full border px-3.5 py-2 text-xs font-semibold ${
                              active
                                ? 'border-[#1669D9] bg-[#EAF3FF] text-[#062357]'
                                : 'border-[var(--border-hairline)] bg-white text-[var(--ink-secondary)] hover:border-[#1669D9]/40'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="client-name"
                        className="block text-sm font-semibold text-[var(--ink-primary)]"
                      >
                        Your Full Name <span className="text-[#C85A00]">*</span>
                      </label>
                      <input
                        id="client-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter full name"
                        className="mt-2 w-full rounded-xl border border-[var(--border-hairline)] bg-[#F7FBFF] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="client-phone"
                        className="block text-sm font-semibold text-[var(--ink-primary)]"
                      >
                        Mobile / WhatsApp Number <span className="text-[#C85A00]">*</span>
                      </label>
                      <input
                        id="client-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        required
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter phone number"
                        className="mt-2 w-full rounded-xl border border-[var(--border-hairline)] bg-[#F7FBFF] px-4 py-3 text-sm text-[var(--ink-primary)] tabular-nums placeholder:text-[var(--ink-muted)]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="student-grade"
                        className="block text-sm font-semibold text-[var(--ink-primary)]"
                      >
                        Student Age or Class (optional)
                      </label>
                      <input
                        id="student-grade"
                        name="student_age_or_grade"
                        type="text"
                        value={ageOrGrade}
                        onChange={(e) => setAgeOrGrade(e.target.value)}
                        placeholder="Enter age or grade"
                        className="mt-2 w-full rounded-xl border border-[var(--border-hairline)] bg-[#F7FBFF] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="client-email"
                        className="block text-sm font-semibold text-[var(--ink-primary)]"
                      >
                        Email Address (optional)
                      </label>
                      <input
                        id="client-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        spellCheck={false}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter email address"
                        className="mt-2 w-full rounded-xl border border-[var(--border-hairline)] bg-[#F7FBFF] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="client-message"
                      className="block text-sm font-semibold text-[var(--ink-primary)]"
                    >
                      What brings you to Aarohan? (optional)
                    </label>
                    <textarea
                      id="client-message"
                      name="message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Add any notes or questions (optional)"
                      className="mt-2 w-full rounded-xl border border-[var(--border-hairline)] bg-[#F7FBFF] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      aria-live="polite"
                      className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="aarohan-btn flex w-full items-center justify-center gap-2.5 rounded-full bg-[#062357] px-6 py-4 text-base font-bold text-white shadow-lg shadow-[#062357]/15 hover:bg-[#0B357E] disabled:opacity-65"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                        <span>Submitting Request…</span>
                      </>
                    ) : (
                      <span>Confirm Appointment Request</span>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
