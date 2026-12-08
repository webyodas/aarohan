import { createSessionToken, SESSION_COOKIE } from '../session';

interface Env {
  DB: D1Database;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  SESSION_SECRET?: string;
}

export const onRequestGet: PagesFunction<Env> = async ({ env, request }) => {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  if (!code || !env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET) {
    return Response.redirect(`${url.origin}/#book`, 302);
  }

  const redirectUri = `${url.origin}/api/auth/google/callback`;
  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: env.GOOGLE_CLIENT_ID,
      client_secret: env.GOOGLE_CLIENT_SECRET,
      redirect_uri: redirectUri,
      grant_type: 'authorization_code',
    }),
  });

  if (!tokenRes.ok) {
    return Response.redirect(`${url.origin}/#book`, 302);
  }

  const tokenData = (await tokenRes.json()) as { access_token?: string };
  if (!tokenData.access_token) {
    return Response.redirect(`${url.origin}/#book`, 302);
  }

  const userRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
    headers: { Authorization: `Bearer ${tokenData.access_token}` },
  });
  if (!userRes.ok) {
    return Response.redirect(`${url.origin}/#book`, 302);
  }

  const profile = (await userRes.json()) as {
    sub?: string;
    email?: string;
    name?: string;
    picture?: string;
  };
  if (!profile.sub || !profile.email) {
    return Response.redirect(`${url.origin}/#book`, 302);
  }

  await env.DB.prepare(
    `INSERT INTO users (google_sub, email, name, picture, last_login_at, updated_at)
     VALUES (?, ?, ?, ?, datetime('now'), datetime('now'))
     ON CONFLICT(google_sub) DO UPDATE SET
       email = excluded.email,
       name = excluded.name,
       picture = excluded.picture,
       last_login_at = datetime('now'),
       updated_at = datetime('now')`
  )
    .bind(profile.sub, profile.email, profile.name || profile.email, profile.picture || '')
    .run();

  const userRow = (await env.DB.prepare('SELECT id FROM users WHERE google_sub = ?')
    .bind(profile.sub)
    .first()) as { id?: number } | null;

  if (!userRow?.id) {
    return Response.redirect(`${url.origin}/#book`, 302);
  }

  const secret = env.SESSION_SECRET || 'aarohan-cf-session-2026-x9k2m7';
  const token = await createSessionToken(userRow.id, secret);

  const headers = new Headers();
  headers.set('Location', `${url.origin}/#book`);
  headers.set(
    'Set-Cookie',
    `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${30 * 24 * 3600}`
  );
  return new Response(null, { status: 302, headers });
};
