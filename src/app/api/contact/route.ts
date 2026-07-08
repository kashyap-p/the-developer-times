import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { sendContactNotification, isEmailConfigured } from "@/lib/email";

/** Basic email shape check. */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Contact form endpoint.
 *
 * 1. Validates the submission.
 * 2. Tries to persist it (SQLite locally; on Vercel's ephemeral FS this
 *    may fail and we degrade gracefully).
 * 3. Sends an email notification to the owner's personal inbox via
 *    Resend (if RESEND_API_KEY + CONTACT_EMAIL are set).
 *
 * The visitor always sees a success toast if validation passes, even if
 * the DB save or email send fails server-side — we log those errors so
 * nothing is silently lost.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid request body." },
        { status: 400 }
      );
    }

    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!email || !EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, error: "A valid email is required." },
        { status: 422 }
      );
    }
    if (!message || message.length < 5) {
      return NextResponse.json(
        { ok: false, error: "Please write a message of at least 5 characters." },
        { status: 422 }
      );
    }
    if (message.length > 5000) {
      return NextResponse.json(
        { ok: false, error: "Message is too long (5000 chars max)." },
        { status: 422 }
      );
    }

    // 1) Try to persist to the database.
    let id: string | undefined;
    let persisted = false;
    try {
      const saved = await db.contactMessage.create({
        data: { email, message },
        select: { id: true, createdAt: true },
      });
      id = saved.id;
      persisted = true;
    } catch (dbErr) {
      // Ephemeral serverless filesystem (e.g. Vercel without a persistent DB).
      console.error("[/api/contact] DB unavailable, accepting anyway:", dbErr);
      console.info("[/api/contact] submission:", { email, message });
    }

    // 2) Send email notification to the owner's personal inbox.
    let emailed = false;
    if (isEmailConfigured()) {
      const res = await sendContactNotification({ fromEmail: email, message, id });
      emailed = res.sent;
      if (!res.sent && res.error) {
        console.error("[/api/contact] email send failed:", res.error);
      }
    } else {
      console.warn("[/api/contact] email not configured (RESEND_API_KEY / CONTACT_EMAIL missing)");
    }

    return NextResponse.json(
      { ok: true, id, persisted, emailed },
      { status: 201 }
    );
  } catch (err) {
    console.error("[/api/contact] error:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong filing your story. Try again." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { ok: false, error: "Method not allowed. Use POST." },
    { status: 405 }
  );
}
