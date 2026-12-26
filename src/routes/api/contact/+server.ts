import { json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import type { RequestHandler } from './$types';

const RECIPIENT_EMAIL = 'riteek7.12@gmail.com';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const POST: RequestHandler = async ({ request }) => {
  const apiKey = env.RESEND_API_KEY;
  if (!apiKey) {
    return json(
      { error: 'Email service is not configured.' },
      { status: 500 }
    );
  }

  let body: { name?: unknown; email?: unknown; message?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!name || !email || !message) {
    return json({ error: 'Please fill in all fields.' }, { status: 400 });
  }

  if (!EMAIL_RE.test(email)) {
    return json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: [RECIPIENT_EMAIL],
      reply_to: email,
      subject: `Portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`
    })
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    console.error('Resend API error:', res.status, errText);
    return json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 502 }
    );
  }

  return json({ ok: true });
};
