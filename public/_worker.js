/**
 * Cloudflare Pages Advanced Mode worker.
 * Placed in public/ so Astro copies it into dist/ on build.
 */
const MAX_NAME = 100;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 5000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function asTrimmedString(value, max) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > max) return null;
  return trimmed;
}

async function handleContact(request, env) {
  if (request.method !== 'POST') {
    return json({ ok: false, error: 'method' }, 405);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }

  // Honeypot: bots that fill hidden fields get a fake success.
  if (typeof body.company === 'string' && body.company.trim() !== '') {
    return json({ ok: true });
  }

  const name = asTrimmedString(body.name, MAX_NAME);
  const email = asTrimmedString(body.email, MAX_EMAIL);
  const message = asTrimmedString(body.message, MAX_MESSAGE);

  if (!name || !email || !message || !EMAIL_RE.test(email)) {
    return json({ ok: false, error: 'validation' }, 400);
  }

  if (!env.RESEND_API_KEY) {
    return json({ ok: false, error: 'misconfigured' }, 500);
  }

  const text = [
    'Nokorika Studio お問い合わせフォームより',
    '',
    `お名前: ${name}`,
    `メール: ${email}`,
    '',
    '—— メッセージ ——',
    message,
  ].join('\n');

  const resendRes = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Nokorika Studio <noreply@nokorikastudio.com>',
      to: ['contact@nokorikastudio.com'],
      reply_to: email,
      subject: `[お問い合わせ] ${name}`,
      text,
    }),
  });

  if (!resendRes.ok) {
    return json({ ok: false, error: 'send_failed' }, 502);
  }

  return json({ ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, '') || '/';

    if (path === '/api/contact') {
      return handleContact(request, env);
    }

    // Serve static assets for everything else.
    return env.ASSETS.fetch(request);
  },
};
