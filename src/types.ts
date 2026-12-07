export interface Counselor {
  id: number;
  slug: string;
  name: string;
  role: string;
  experience: string;
  specializations: string[];
  bio: string;
  session_modes: string[];
  languages: string;
  phone: string;
  availability_status: 'Available' | 'Busy' | 'On Leave';
  is_active: boolean;
  avatar_color: string;
  avatar_url: string;
  display_order: number;
}

export interface BookingPayload {
  name: string;
  phone: string;
  email: string;
  seeking_for: string;
  student_age_or_grade: string;
  service_requested: string;
  focus_pillar: string;
  counselor_id: number | null;
  counselor_name: string;
  session_mode: string;
  preferred_date: string;
  preferred_slot: string;
  message: string;
}

export interface CreatedLead extends BookingPayload {
  id: number;
  reference_code: string;
  status: string;
  created_at: string;
}
