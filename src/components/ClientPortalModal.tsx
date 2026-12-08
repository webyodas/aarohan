import { Calendar, FileText, LogOut, User, X } from 'lucide-react';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  picture?: string;
  phone?: string;
  seeking_for?: string;
  student_age_or_grade?: string;
}

export interface ClientAppointment {
  id: number;
  reference_code: string;
  service_requested: string;
  counselor_name: string;
  session_mode: string;
  preferred_date: string;
  preferred_slot: string;
  status: string;
  session_summary?: string;
  created_at: string;
}

interface ClientPortalModalProps {
  open: boolean;
  user: AuthUser;
  appointments: ClientAppointment[];
  onClose: () => void;
  onSignOut: () => void;
  onBookNew: () => void;
}

export function ClientPortalModal({
  open,
  user,
  appointments,
  onClose,
  onSignOut,
  onBookNew,
}: ClientPortalModalProps) {
  if (!open) return null;

  const completedCount = appointments.filter((a) => a.status === 'Completed').length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#062357]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="client-portal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#062357]/12 bg-white p-6 text-[#062357] shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#062357]/10 pb-4">
          <div className="flex items-center gap-3">
            {user.picture ? (
              <img
                src={user.picture}
                alt={user.name}
                className="h-11 w-11 rounded-full border border-[#062357]/15 object-cover"
              />
            ) : (
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#062357] text-white">
                <User className="h-5 w-5" />
              </span>
            )}
            <div>
              <h2 id="client-portal-title" className="font-display text-lg font-bold text-[#062357]">
                {user.name}
              </h2>
              <p className="text-xs text-[#526A92]">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#062357]/12 bg-[#F6FAFF] px-3 py-1.5 text-xs font-semibold text-[#526A92] hover:text-rose-700"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign out</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="rounded-xl border border-[#062357]/12 bg-[#F6FAFF] p-2 text-[#526A92] hover:text-[#062357]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-[#062357]/10 bg-[#F7FBFF] p-4">
            <p className="text-xs font-semibold text-[#526A92]">Total Bookings</p>
            <p className="font-display mt-1 text-2xl font-bold text-[#062357]">{appointments.length}</p>
          </div>
          <div className="rounded-2xl border border-[#062357]/10 bg-[#F7FBFF] p-4">
            <p className="text-xs font-semibold text-[#526A92]">Sessions Completed</p>
            <p className="font-display mt-1 text-2xl font-bold text-emerald-700">{completedCount}</p>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-[#062357]">
              Your Counselling Sessions &amp; Summaries
            </h3>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookNew();
              }}
              className="text-xs font-bold text-[#1669D9] hover:underline"
            >
              + Book New Session
            </button>
          </div>

          {appointments.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-[#062357]/18 bg-[#F7FBFF] px-5 py-8 text-center">
              <Calendar className="mx-auto h-8 w-8 text-[#526A92]" strokeWidth={1.6} aria-hidden="true" />
              <p className="mt-2 text-sm font-semibold text-[#062357]">No sessions booked yet</p>
              <p className="mt-1 text-xs text-[#526A92]">
                Your appointments and counsellor session summaries will appear here.
              </p>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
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
        </div>
      </div>
    </div>
  );
}
