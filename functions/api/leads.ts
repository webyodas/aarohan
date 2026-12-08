import { sendWebPush } from './webpush';
import { verifySessionToken } from './auth/session';

interface Env {
  DB: D1Database;
  VAPID_PUBLIC_KEY?: string;
  VAPID_PRIVATE_KEY?: string;
  VAPID_X?: string;
  VAPID_Y?: string;
  SESSION_SECRET?: string;
}

const CORS_HEADERS = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export const onRequestOptions: PagesFunction = async () =>
  new Response(null, { status: 204, headers: CORS_HEADERS });

export const onRequestGet: PagesFunction<Env> = async ({ env, request }) => {
  try {
    if (!env.DB) {
      return new Response(JSON.stringify({ success: false, error: "D1 binding 'DB' not configured" }), {
        status: 500,
        headers: CORS_HEADERS,
      });
    }

    const url = new URL(request.url);
    const status = url.searchParams.get('status');
    const counselorId = url.searchParams.get('counselorId');
    const search = url.searchParams.get('search');

    let query = 'SELECT * FROM leads WHERE 1=1';
    const params: unknown[] = [];

    if (status && status !== 'All') {
      query += ' AND status = ?';
      params.push(status);
    }

    if (counselorId && counselorId !== 'All') {
      query += ' AND counselor_id = ?';
      params.push(Number(counselorId));
    }

    if (search) {
      query +=
        ' AND (name LIKE ? OR phone LIKE ? OR email LIKE ? OR service_requested LIKE ? OR counselor_name LIKE ? OR reference_code LIKE ?)';
      const term = `%${search.trim()}%`;
      params.push(term, term, term, term, term, term);
    }

    query += ' ORDER BY created_at DESC, id DESC LIMIT 200';
    const stmt = env.DB.prepare(query);
    const { results } = params.length > 0 ? await stmt.bind(...params).all() : await stmt.all();

    return new Response(JSON.stringify({ success: true, leads: results || [] }), { headers: CORS_HEADERS });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to load leads';
    return new Response(JSON.stringify({ success: false, error: message }), {
      status: 500,
      headers: CORS_HEADERS,
    });
  }
};

export const onRequestPost: PagesFunction<Env> = async ({ env, request }) => {
  try {
    if (!env.DB) {
      return new Response(JSON.stringify({ success: false, error: "D1 binding 'DB' not configured" }), {
        status: 500,
        headers: CORS_HEADERS,
      });
    }

    const body = (await request.json()) as Record<string, unknown>;
    const name = String(body.name || '').trim();
    const phone = String(body.phone || '').trim();
    const serviceRequested = String(body.service_requested || '').trim();

    if (!name || !phone || !serviceRequested) {
      return new Response(
        JSON.stringify({ success: false, error: 'Name, phone number, and counselling service are required' }),
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const istNow = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
    const dd = String(istNow.getUTCDate()).padStart(2, '0');
    const mm = String(istNow.getUTCMonth() + 1).padStart(2, '0');
    const yy = String(istNow.getUTCFullYear()).slice(-2);
    const dayPrefix = `AAR-${dd}${mm}${yy}-`;
    const countRow = (await env.DB.prepare(
      'SELECT COUNT(*) as cnt FROM leads WHERE reference_code LIKE ?'
    )
      .bind(`${dayPrefix}%`)
      .first()) as { cnt?: number } | null;
    const seq = String(Number(countRow?.cnt || 0) + 1).padStart(2, '0');
    const referenceCode = `${dayPrefix}${seq}`;

    const counselorId = body.counselor_id ? Number(body.counselor_id) : null;
    const counselorName = String(body.counselor_name || 'Prahlad Rawal').trim();
    const secret = env.SESSION_SECRET || 'aarohan-cf-session-2026-x9k2m7';
    const userId = await verifySessionToken(request.headers.get('Cookie'), secret);

    const res = await env.DB.prepare(
      `INSERT INTO leads (
        reference_code, user_id, name, phone, email, seeking_for, student_age_or_grade,
        service_requested, focus_pillar, counselor_id, counselor_name,
        session_mode, preferred_date, preferred_slot, message, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New')`
    )
      .bind(
        referenceCode,
        userId,
        name,
        phone,
        String(body.email || '').trim(),
        String(body.seeking_for || 'Student').trim(),
        String(body.student_age_or_grade || '').trim(),
        serviceRequested,
        String(body.focus_pillar || '').trim(),
        counselorId,
        counselorName,
        String(body.session_mode || 'In-Person (Palghar West)').trim(),
        String(body.preferred_date || '').trim(),
        String(body.preferred_slot || 'Flexible').trim(),
        String(body.message || '').trim()
      )
      .run();

    if (userId) {
      await env.DB.prepare(
        `UPDATE users
         SET phone = COALESCE(NULLIF(?, ''), phone),
             seeking_for = COALESCE(NULLIF(?, ''), seeking_for),
             student_age_or_grade = COALESCE(NULLIF(?, ''), student_age_or_grade),
             updated_at = datetime('now')
         WHERE id = ?`
      )
        .bind(
          phone,
          String(body.seeking_for || '').trim(),
          String(body.student_age_or_grade || '').trim(),
          userId
        )
        .run();
    }

    const created = await env.DB.prepare('SELECT * FROM leads WHERE id = ?')
      .bind(res.meta.last_row_id)
      .first();

    if (env.VAPID_PUBLIC_KEY && env.VAPID_PRIVATE_KEY && env.VAPID_X && env.VAPID_Y) {
      try {
        const subs = await env.DB.prepare(
          'SELECT endpoint, p256dh, auth FROM push_subscriptions'
        ).all();
        const list = (subs.results || []) as Array<{
          endpoint: string;
          p256dh: string;
          auth: string;
        }>;
        await Promise.all(
          list.map(async (sub) => {
            const status = await sendWebPush(
              sub,
              {
                title: `New Booking: ${name}`,
                body: `${serviceRequested} with ${counselorName} (${referenceCode})`,
                url: '/?tab=leads',
              },
              {
                publicKey: env.VAPID_PUBLIC_KEY!,
                x: env.VAPID_X!,
                y: env.VAPID_Y!,
                d: env.VAPID_PRIVATE_KEY!,
              }
            );
            if (status === 404 || status === 410) {
              await env.DB.prepare('DELETE FROM push_subscriptions WHERE endpoint = ?')
                .bind(sub.endpoint)
                .run();
            }
          })
        );
      } catch {
        // Non-fatal: booking already saved
      }
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Appointment request submitted successfully',
        lead: created,
      }),
      { status: 201, headers: CORS_HEADERS }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to submit booking';
    return new Response(JSON.stringify({ success: false, error: message }), {
      status: 500,
      headers: CORS_HEADERS,
    });
  }
};

export const onRequestPatch: PagesFunction<Env> = async ({ env, request }) => {
  try {
    if (!env.DB) {
      return new Response(JSON.stringify({ success: false, error: "D1 binding 'DB' not configured" }), {
        status: 500,
        headers: CORS_HEADERS,
      });
    }

    const body = (await request.json()) as Record<string, unknown>;
    const id = Number(body.id);
    if (!id) {
      return new Response(JSON.stringify({ success: false, error: 'Lead id is required' }), {
        status: 400,
        headers: CORS_HEADERS,
      });
    }

    const sets: string[] = [];
    const params: unknown[] = [];
    const fields = ['status', 'notes', 'counselor_name', 'session_mode', 'preferred_date', 'preferred_slot'];

    for (const f of fields) {
      if (body[f] !== undefined) {
        sets.push(`${f} = ?`);
        params.push(String(body[f]).trim());
      }
    }

    if (body.counselor_id !== undefined) {
      sets.push('counselor_id = ?');
      params.push(body.counselor_id === null ? null : Number(body.counselor_id));
    }

    if (sets.length === 0) {
      return new Response(JSON.stringify({ success: false, error: 'No fields to update' }), {
        status: 400,
        headers: CORS_HEADERS,
      });
    }

    sets.push("updated_at = datetime('now')");
    params.push(id);

    await env.DB.prepare(`UPDATE leads SET ${sets.join(', ')} WHERE id = ?`).bind(...params).run();
    const updated = await env.DB.prepare('SELECT * FROM leads WHERE id = ?').bind(id).first();

    return new Response(JSON.stringify({ success: true, lead: updated }), { headers: CORS_HEADERS });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to update lead';
    return new Response(JSON.stringify({ success: false, error: message }), {
      status: 500,
      headers: CORS_HEADERS,
    });
  }
};

export const onRequestDelete: PagesFunction<Env> = async ({ env, request }) => {
  try {
    if (!env.DB) {
      return new Response(JSON.stringify({ success: false, error: "D1 binding 'DB' not configured" }), {
        status: 500,
        headers: CORS_HEADERS,
      });
    }

    const url = new URL(request.url);
    const id = Number(url.searchParams.get('id'));
    if (!id) {
      return new Response(JSON.stringify({ success: false, error: 'Lead id is required' }), {
        status: 400,
        headers: CORS_HEADERS,
      });
    }

    await env.DB.prepare('DELETE FROM leads WHERE id = ?').bind(id).run();
    return new Response(JSON.stringify({ success: true, message: 'Lead deleted' }), { headers: CORS_HEADERS });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to delete lead';
    return new Response(JSON.stringify({ success: false, error: message }), {
      status: 500,
      headers: CORS_HEADERS,
    });
  }
};
