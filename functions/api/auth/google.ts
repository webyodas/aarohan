interface Env {
  GOOGLE_CLIENT_ID?: string;
}

export const onRequestGet: PagesFunction<Env> = async ({ env, request }) => {
  const clientId = env.GOOGLE_CLIENT_ID;
  if (!clientId) {
    return new Response('Google OAuth is not configured.', { status: 500 });
  }
  const url = new URL(request.url);
  const redirectUri = `${url.origin}/api/auth/google/callback`;
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'openid email profile',
    prompt: 'select_account',
  });
  return Response.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`, 302);
};
