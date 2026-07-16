/**
 * Sends registration OTP using the Resend HTTP API (no extra npm dependency).
 * @see https://resend.com/docs/send-with-api
 */
export async function sendRegistrationOtpEmail(
  to: string,
  code: string,
  name: string
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error(
      "RESEND_API_KEY is not set. Add it in .env.local / Vercel to send registration emails."
    );
  }

  const from =
    process.env.REGISTRATION_EMAIL_FROM ?? "Toupee Mart <onboarding@resend.dev>";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: "Your Toupee Mart verification code",
      html: `<p>Hi${name ? ` ${escapeHtml(name)}` : ""},</p>
<p>Your verification code is:</p>
<p style="font-size:28px;font-weight:bold;letter-spacing:6px;font-family:monospace;">${escapeHtml(code)}</p>
<p>This code expires in <strong>10 minutes</strong>. If you did not try to create a Toupee Mart account, you can ignore this email.</p>`,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Email provider returned ${res.status}: ${text}`);
  }
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
