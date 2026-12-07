import type { BookingPayload, Counselor, CreatedLead } from '../types';

const FALLBACK_COUNSELORS: Counselor[] = [
  {
    id: 1,
    slug: 'prahlad-rawal',
    name: 'Prahlad Rawal',
    role: 'Lead Counsellor & Direction Mentor',
    experience: 'Aarohan Counselling Center, Palghar West',
    specializations: [
      'Child Counselling',
      'Student Counselling',
      'Career Counselling',
      'Parents Counselling',
      'Support in Overseas Education',
      'Group Counselling in Schools & Institutes',
    ],
    bio: 'Dedicated to helping children, students, and parents turn everyday distraction, academic uncertainty, and exam anxiety into calm clarity and purposeful daily action.',
    session_modes: [
      'In-Person (Palghar West)',
      'Online Video Session',
      'School & Institute Workshop',
    ],
    languages: 'English, Hindi, Marathi',
    phone: '+91 93254 31992',
    availability_status: 'Available',
    is_active: true,
    avatar_color: '#062357',
    avatar_url: '',
    display_order: 1,
  },
];

export async function fetchActiveCounselors(): Promise<Counselor[]> {
  try {
    const res = await fetch('/api/counselors?activeOnly=true', { cache: 'no-store' });
    if (res.ok) {
      const data = (await res.json()) as { success?: boolean; counselors?: Counselor[] };
      if (data.success && Array.isArray(data.counselors) && data.counselors.length > 0) {
        return data.counselors;
      }
    }
  } catch {
    // Graceful fallback if API is unreachable
  }
  return FALLBACK_COUNSELORS;
}

export async function submitAppointmentLead(
  payload: BookingPayload
): Promise<{ success: boolean; lead?: CreatedLead; error?: string }> {
  try {
    const res = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = (await res.json()) as {
      success?: boolean;
      lead?: CreatedLead;
      error?: string;
    };
    if (res.ok && data.success && data.lead) {
      return { success: true, lead: data.lead };
    }
    return {
      success: false,
      error: data.error || 'Unable to submit right now. Please try WhatsApp or call.',
    };
  } catch {
    return {
      success: false,
      error: 'Network hiccup while saving your appointment. Please call or WhatsApp +91 93254 31992.',
    };
  }
}
