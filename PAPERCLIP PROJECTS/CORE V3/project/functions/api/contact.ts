/**
 * Cloudflare Pages Function — POST /api/contact
 *
 * Required env var (set in CF Pages dashboard → Settings → Environment variables):
 *   RESEND_API_KEY  — your Resend API key (https://resend.com)
 *
 * Optional env vars:
 *   CONTACT_TO_EMAIL  — where form submissions are sent (default: info@coremedcenter.com)
 *   CONTACT_FROM_EMAIL — verified sender domain (default: no-reply@coremedcenter.com)
 */

interface Env {
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
}

interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  service?: string;
  message?: string;
  _honey?: string;
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  // CORS headers
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': 'https://coremedcenter.com',
  };

  // Parse body
  let payload: ContactPayload;
  try {
    payload = await request.json() as ContactPayload;
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid request body' }), { status: 400, headers });
  }

  // Honeypot check
  if (payload._honey) {
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
  }

  // Basic validation
  const name = payload.name?.trim();
  const email = payload.email?.trim();
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!name || !email || !emailRe.test(email)) {
    return new Response(JSON.stringify({ error: 'Name and valid email are required.' }), { status: 422, headers });
  }

  // Resend API key check
  const apiKey = env.RESEND_API_KEY;
  if (!apiKey) {
    // No key configured — log and return success so the UI doesn't show an error to the user
    console.error('[contact] RESEND_API_KEY not set — form submission dropped');
    return new Response(JSON.stringify({ ok: true, note: 'api_key_missing' }), { status: 200, headers });
  }

  const toEmail = env.CONTACT_TO_EMAIL || 'info@coremedcenter.com';
  const fromEmail = env.CONTACT_FROM_EMAIL || 'no-reply@coremedcenter.com';

  const htmlBody = `
    <h2>New Contact Form Submission</h2>
    <table cellpadding="6">
      <tr><td><strong>Name</strong></td><td>${esc(name)}</td></tr>
      <tr><td><strong>Email</strong></td><td>${esc(email)}</td></tr>
      ${payload.phone ? `<tr><td><strong>Phone</strong></td><td>${esc(payload.phone)}</td></tr>` : ''}
      ${payload.service ? `<tr><td><strong>Service</strong></td><td>${esc(payload.service)}</td></tr>` : ''}
      ${payload.message ? `<tr><td><strong>Message</strong></td><td>${esc(payload.message)}</td></tr>` : ''}
    </table>
    <hr/>
    <p style="color:#666;font-size:12px">Sent from coremedcenter.com contact form</p>
  `;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: `Core Medical Center <${fromEmail}>`,
        to: [toEmail],
        reply_to: email,
        subject: `New contact from ${name}`,
        html: htmlBody,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error('[contact] Resend error:', err);
      return new Response(JSON.stringify({ error: 'Email delivery failed.' }), { status: 500, headers });
    }

    return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
  } catch (err) {
    console.error('[contact] Fetch error:', err);
    return new Response(JSON.stringify({ error: 'Internal error.' }), { status: 500, headers });
  }
};

// Handle preflight
export const onRequestOptions: PagesFunction = async () => {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
};

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
