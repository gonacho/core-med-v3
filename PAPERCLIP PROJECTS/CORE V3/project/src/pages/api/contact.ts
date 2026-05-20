export const prerender = false;

import type { APIRoute } from 'astro';

interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  service?: string;
  message?: string;
  _honey?: string;
}

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const body = (await request.json()) as ContactPayload;

    // Honeypot check
    if (body._honey) {
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    }

    // Field validation
    const name = body.name?.trim();
    const email = body.email?.trim();

    if (!name || name.length < 2) {
      return new Response(JSON.stringify({ error: 'Name is required.' }), { status: 400 });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return new Response(JSON.stringify({ error: 'Valid email is required.' }), { status: 400 });
    }

    // Get Resend API key from Cloudflare env
    // @ts-ignore
    const RESEND_API_KEY = locals?.runtime?.env?.RESEND_API_KEY || '';

    if (!RESEND_API_KEY || RESEND_API_KEY === 'PLACEHOLDER_SET_IN_CLOUDFLARE_DASHBOARD') {
      // Dev mode — log only
      console.log('[contact form]', { name, email, phone: body.phone, service: body.service, message: body.message });
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    }

    // Send email via Resend
    const emailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Core Medical Center <noreply@coremedcenter.com>',
        to: ['info@coremedcenter.com'],
        reply_to: email,
        subject: `New Appointment Request from ${name}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${body.phone || 'Not provided'}</p>
          <p><strong>Service:</strong> ${body.service || 'Not specified'}</p>
          <p><strong>Message:</strong> ${body.message || 'None'}</p>
          <hr>
          <p><a href="https://www.google.com/maps/place/?q=place_id:ChIJ7bWPCLQbwYcROUQO0t22wvg">Leave us a Google Review</a></p>
        `,
      }),
    });

    if (!emailRes.ok) {
      throw new Error(`Resend error: ${emailRes.status}`);
    }

    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (err) {
    console.error('[contact form error]', err);
    return new Response(JSON.stringify({ error: 'Server error. Please call us directly.' }), { status: 500 });
  }
};
