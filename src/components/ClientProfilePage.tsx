import { useState, type FormEvent } from 'react';
import { ArrowLeft, Calendar, CheckCircle2, FileText, LogOut, Save, User } from 'lucide-react';
import { SEEKING_FOR_OPTIONS } from '../data/aarohanContent';
import type { AuthUser, ClientAppointment } from './ClientPortalModal';

interface ClientProfilePageProps {
  user: AuthUser;
  appointments: ClientAppointment[];
  onBack: () => void;
  onSignOut: () => void;
  onBookNew: () => void;
  onUserUpdated: (user: AuthUser) => void;
}

export function ClientProfilePage({
  user,
  appointments,
  onBack,
  onSignOut,
  onBookNew,
  onUserUpdated,
}: ClientProfilePageProps) {
  const [name, setName] = useState(user.name || '');
  const [phone, setPhone] = useState(user.phone || '');
  const [seekingFor, setSeekingFor] = useState(user.seeking_for || 'Student');
  const [ageOrGrade, setAgeOrGrade] = useState(user.student_age_or_grade || '');
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  const completedCount = appointments.filter((a) => a.status === 'Completed').length;

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg('');
    try {
      const res = await fetch('/api/auth/me', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          seeking_for: seekingFor,
          student_age_or_grade: ageOrGrade.trim(),
        }),
      });
      const data = (await res.json()) as { success?: boolean; user?: AuthUser };
      if (res.ok && data.success && data.user) {
        onUserUpdated(data.user);
        setSavedMsg('Profile updated.');
        setTimeout(() => setSavedMsg(''), 3000);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] pb-24 pt-6 text-[var(--ink-primary)] sm:pt-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-white px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] shadow-xs transition-colors hover:border-[#1669D9]/45 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            <span>Back to Aarohan Home</span>
          </button>

          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-white px-3.5 py-2 text-xs font-semibold text-[#526A92] shadow-xs hover:text-rose-700"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Sign out</span>
          </button>
        </div>

        <section className="mt-6 rounded-[1.75rem] border border-[var(--border-hairline)] bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              {user.picture ? (
                <img
                  src={user.picture}
                  alt={user.name}
                  className="h-14 w-14 rounded-full border border-[#062357]/15 object-cover"
                />
              ) : (
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#062357] text-white">
                  <User className="h-6 w-6" />
                </span>
              )}
              <div>
                <h1 className="font-display text-2xl font-bold text-[#062357]">{user.name}</h1>
                <p className="text-xs text-[#526A92] sm:text-sm">{user.email}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="rounded-2xl border border-[#062357]/10 bg-[#F7FBFF] px-4 py-2.5 text-center">
                <p className="text-[11px] font-semibold text-[#526A92]">Total Bookings</p>
                <p className="font-display text-xl font-bold text-[#062357]">{appointments.length}</p>
              </div>
              <div className="rounded-2xl border border-[#062357]/10 bg-[#F7FBFF] px-4 py-2.5 text-center">
                <p className="text-[11px] font-semibold text-[#526A92]">Completed</p>
                <p className="font-display text-xl font-bold text-emerald-700">{completedCount}</p>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="rounded-[1.75rem] border border-[var(--border-hairline)] bg-white p-6 shadow-xs lg:col-span-5">
            <h2 className="font-display text-lg font-bold text-[#062357]">Your Profile Details</h2>
            <p className="mt-1 text-xs text-[#526A92]">
              Keep your details updated so future bookings auto-fill automatically.
            </p>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div>
                <label htmlFor="p-name" className="block text-xs font-semibold text-[#062357]">
                  Full Name
                </label>
                <input
                  id="p-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#062357]/15 bg-[#F6FAFF] px-3.5 py-2.5 text-sm text-[#062357]"
                />
              </div>

              <div>
                <label htmlFor="p-phone" className="block text-xs font-semibold text-[#062357]">
                  Phone / WhatsApp
                </label>
                <input
                  id="p-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter phone number"
                  className="mt-1.5 w-full rounded-xl border border-[#062357]/15 bg-[#F6FAFF] px-3.5 py-2.5 text-sm text-[#062357]"
                />
              </div>

              <div>
                <label htmlFor="p-for" className="block text-xs font-semibold text-[#062357]">
                  Counselling For
                </label>
                <select
                  id="p-for"
                  value={seekingFor}
                  onChange={(e) => setSeekingFor(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#062357]/15 bg-[#F6FAFF] px-3.5 py-2.5 text-sm text-[#062357]"
                >
                  {SEEKING_FOR_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="p-age" className="block text-xs font-semibold text-[#062357]">
                  Student Age / Grade (Optional)
                </label>
                <input
                  id="p-age"
                  type="text"
                  value={ageOrGrade}
                  onChange={(e) => setAgeOrGrade(e.target.value)}
                  placeholder="Enter age or grade"
                  className="mt-1.5 w-full rounded-xl border border-[#062357]/15 bg-[#F6FAFF] px-3.5 py-2.5 text-sm text-[#062357]"
                />
              </div>

              {savedMsg && (
                <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>{savedMsg}</span>
                </p>
              )}

              <button
                type="submit"
                disabled={saving}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#062357] px-5 py-3 text-xs font-bold text-white shadow-sm hover:bg-[#0B357E] disabled:opacity-60 sm:text-sm"
              >
                <Save className="h-4 w-4 text-[#FF941A]" aria-hidden="true" />
                <span>{saving ? 'Saving…' : 'Save Profile'}</span>
              </button>
            </form>
          </section>

          <section className="rounded-[1.75rem] border border-[var(--border-hairline)] bg-white p-6 shadow-xs lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-[#062357]">
                Sessions &amp; Counsellor Summaries
              </h2>
              <button
                type="button"
                onClick={onBookNew}
                className="text-xs font-bold text-[#1669D9] hover:underline"
              >
                + Book New Session
              </button>
            </div>

            {appointments.length === 0 ? (
              <div className="mt-5 rounded-2xl border border-dashed border-[#062357]/18 bg-[#F7FBFF] px-5 py-10 text-center">
                <Calendar className="mx-auto h-8 w-8 text-[#526A92]" strokeWidth={1.6} aria-hidden="true" />
                <p className="mt-2 text-sm font-semibold text-[#062357]">No sessions booked yet</p>
                <p className="mt-1 text-xs text-[#526A92]">
                  Your appointments and counsellor session summaries will appear here.
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-3.5">
                {appointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="rounded-2xl border border-[#062357]/10 bg-[#F7FBFF] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#1669D9]">{apt.reference_code}</span>
                      <span className="rounded-full border border-[#062357]/12 bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#062357]">
                        {apt.status}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-bold text-[#062357]">{apt.service_requested}</p>
                    <p className="mt-0.5 text-xs text-[#526A92]">
                      With {apt.counselor_name} · {apt.session_mode}
                      {apt.preferred_date
                        ? ` · ${apt.preferred_date.split('-').reverse().join('/')}`
                        : ''}
                    </p>

                    {apt.session_summary ? (
                      <div className="mt-3 rounded-xl border border-emerald-200 bg-white p-3 text-xs leading-relaxed text-[#2B436E]">
                        <div className="mb-1 flex items-center gap-1.5 font-bold text-emerald-800">
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Counsellor Session Summary</span>
                        </div>
                        <p>{apt.session_summary}</p>
                      </div>
                    ) : (
                      <p className="mt-2.5 text-[11px] italic text-[#526A92]">
                        Session summary will be added by your counsellor after the session.
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
