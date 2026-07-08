import { Resend } from "resend";

/**
 * Email notification helper for contact-form submissions.
 *
 * Uses Resend (https://resend.com). Configure with two env vars:
 *   - RESEND_API_KEY  — from https://resend.com/api-keys
 *   - CONTACT_EMAIL   — the personal inbox that receives submissions
 *
 * On the Resend free tier (no custom domain), notifications are sent
 * FROM "onboarding@resend.dev" TO the CONTACT_EMAIL (the address you
 * signed up with). The submitter's email is in the subject, body, and
 * Reply-To header so you can hit "reply" to respond to them directly.
 *
 * If the env vars are not set, `sendContactNotification` resolves to
 * `false` (skipped) so the contact API still accepts the submission
 * and returns success — the feature degrades gracefully.
 */

let client: Resend | null = null;

function getClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  if (!client) client = new Resend(apiKey);
  return client;
}

const FROM_ADDRESS = "The Developer Times <onboarding@resend.dev>";

export async function sendContactNotification(params: {
  /** Submitter's email address (from the form). */
  fromEmail: string;
  /** Submitter's message (from the form). */
  message: string;
  /** Optional submission id from the DB, for reference. */
  id?: string;
}): Promise<{ sent: boolean; error?: string }> {
  const resend = getClient();
  const to = process.env.CONTACT_EMAIL;
  if (!resend || !to) {
    return { sent: false, error: "Email not configured" };
  }

  const subject = `📰 New dispatch from ${params.fromEmail}`;
  const text = `New contact-form submission on The Developer Times.

From: ${params.fromEmail}
${params.id ? `Ref:  ${params.id}\n` : ""}
----- Message -----
${params.message}
-------------------

Reply directly to ${params.fromEmail} to respond.`;

  const html = `
<div style="font-family: Georgia, 'Times New Roman', serif; max-width: 560px; margin: 0 auto; background:#f4efe2; padding: 24px; border:1px solid #c9bfa8;">
  <div style="text-align:center; border-bottom:3px double #1a1714; padding-bottom:12px; margin-bottom:16px;">
    <h1 style="font-size:28px; margin:0; color:#1a1714; letter-spacing:0.02em;">The Developer Times</h1>
    <p style="font-size:11px; letter-spacing:0.3em; text-transform:uppercase; color:#5c5347; margin:4px 0 0;">📰 New Dispatch from the Wire Room</p>
  </div>
  <table style="width:100%; font-size:14px; color:#1a1714;">
    <tr><td style="padding:4px 0; color:#a01c14; font-weight:bold; width:80px; vertical-align:top;">FROM</td><td style="padding:4px 0;"><a href="mailto:${escapeHtml(params.fromEmail)}" style="color:#1a1714;">${escapeHtml(params.fromEmail)}</a></td></tr>
    ${params.id ? `<tr><td style="padding:4px 0; color:#a01c14; font-weight:bold; vertical-align:top;">REF</td><td style="padding:4px 0; font-family:monospace;">${escapeHtml(params.id)}</td></tr>` : ""}
  </table>
  <div style="margin:16px 0; border-top:1px solid #c9bfa8;"></div>
  <p style="font-size:11px; letter-spacing:0.2em; text-transform:uppercase; color:#a01c14; margin:0 0 8px;">▌ The Dispatch</p>
  <div style="font-size:15px; line-height:1.6; color:#1a1714; white-space:pre-wrap; padding:12px; background:#fbf7ec; border-left:3px solid #a01c14;">${escapeHtml(params.message)}</div>
  <div style="margin-top:24px; padding-top:12px; border-top:1px solid #c9bfa8; font-size:12px; color:#5c5347;">
    Reply directly to <a href="mailto:${escapeHtml(params.fromEmail)}" style="color:#a01c14;">${escapeHtml(params.fromEmail)}</a> to respond to this dispatch.
  </div>
</div>`;

  try {
    const { error } = await resend.emails.send({
      from: FROM_ADDRESS,
      to,
      replyTo: params.fromEmail,
      subject,
      text,
      html,
    });
    if (error) {
      console.error("[email] Resend error:", error);
      return { sent: false, error: error.message };
    }
    return { sent: true };
  } catch (err) {
    console.error("[email] send threw:", err);
    return {
      sent: false,
      error: err instanceof Error ? err.message : "Unknown email error",
    };
  }
}

/** Whether email notifications are configured. */
export function isEmailConfigured(): boolean {
  return !!(process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL);
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
