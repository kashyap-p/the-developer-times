import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

/** Basic email shape check. */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Contact form endpoint.
 *
 * On a persistent environment (local dev, a VPS, or Vercel with a
 * connected Postgres/Turso DB) the message is saved to the database.
 *
 * On Vercel's default serverless filesystem (ephemeral, read-only-ish),
 * the save may fail — in that case we still accept and log the
 * submission so the form keeps working for the visitor. To enable
 * persistent storage on Vercel, connect Vercel Postgres or Turso and
 * set DATABASE_URL accordingly.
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

    // Try to persist. On serverless (Vercel) without a persistent DB,
    // this may throw — we degrade gracefully so the form still works.
    try {
      const saved = await db.contactMessage.create({
        data: { email, message },
        select: { id: true, createdAt: true },
      });
      return NextResponse.json(
        { ok: true, id: saved.id, createdAt: saved.createdAt, persisted: true },
        { status: 201 }
      );
    } catch (dbErr) {
      // Database unavailable (e.g. Vercel ephemeral filesystem). Accept
      // the submission anyway and log it server-side.
      console.error("[/api/contact] DB unavailable, accepting anyway:", dbErr);
      console.info("[/api/contact] submission:", { email, message });
      return NextResponse.json(
        { ok: true, persisted: false },
        { status: 201 }
      );
    }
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
