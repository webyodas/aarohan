import { SESSION_COOKIE, verifySessionToken } from './session';

interface Env {
  DB: D1Database;
  SESSION_SECRET?: string;
}

const JSON_HEADERS = { 'Content-Type': 'application/json' };

export const onRequestGet: PagesFunction<Env> = async ({ env, request }) => {
  const secret = env.SESSION_SECRET || 'aarohan-cf-session-2026-x9k2m7';
  const userId = await verifySessionToken(request.headers.get('Cookie'), secret);
  if (!userId) {
    return new Response(JSON.stringify({ success: true, user: null, appointments: [] }), {
      status: 200,
      headers: JSON_HEADERS,
    });
  }

  const user = await env.DB.prepare(
    'SELECT id, email, name, picture, phone, seeking_for, student_age_or_grade, created_at FROM users WHERE id = ?'
  )
    .bind(userId)
    .first();

  if (!user) {
    return new Response(JSON.stringify({ success: true, user: null, appointments: [] }), {
      status: 200,
      headers: JSON_HEADERS,
    });
  }

  const leadsRes = await env.DB.prepare(
    `SELECT id, reference_code, service_requested, counselor_name, session_mode, preferred_date, preferred_slot, status, session_summary, created_at
     FROM leads
     WHERE user_id = ? OR (email != '' AND email = ?)
     ORDER BY created_at DESC LIMIT 20`
  )
    .bind(userId, (user as { email: string }).email)
    .all();

  return new Response(
    JSON.stringify({
      success: true,
      user,
      appointments: leadsRes.results || [],
    }),
    { status: 200, headers: JSON_HEADERS }
  );
};

export const onRequestPatch: PagesFunction<Env> = async ({ env, request }) => {
  const secret = env.SESSION_SECRET || 'aarohan-cf-session-2026-x9k2m7';
  const userId = await verifySessionToken(request.headers.get('Cookie'), secret);
  if (!userId) {
    return new Response(JSON.stringify({ success: false, error: 'Not signed in' }), {
      status: 401,
      headers: JSON_HEADERS,
    });
  }

  const body = (await request.json()) as {
    name?: string;
    phone?: string;
    seeking_for?: string;
    student_age_or_grade?: string;
  };

  await env.DB.prepare(
    `UPDATE users
     SET name = COALESCE(NULLIF(?, ''), name),
         phone = ?,
         seeking_for = ?,
         student_age_or_grade = ?,
         updated_at = datetime('now')
     WHERE id = ?`
  )
    .bind(
      String(body.name || '').trim(),
      String(body.phone || '').trim(),
      String(body.seeking_for || 'Student').trim(),
      String(body.student_age_or_grade || '').trim(),
      userId
    )
    .run();

  const updated = await env.DB.prepare(
    'SELECT id, email, name, picture, phone, seeking_for, student_age_or_grade, created_at FROM users WHERE id = ?'
  )
    .bind(userId)
    .first();

  return new Response(JSON.stringify({ success: true, user: updated }), {
    status: 200,
    headers: JSON_HEADERS,
  });
};

export const onRequestDelete: PagesFunction<Env> = async () => {
  const headers = new Headers(JSON_HEADERS);
  headers.set(
    'Set-Cookie',
    `${SESSION_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`
  );
  return new Response(JSON.stringify({ success: true }), { status: 200, headers });
};
