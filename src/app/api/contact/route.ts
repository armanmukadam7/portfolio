import { NextResponse } from "next/server";

/**
 * Starter Next.js 16 Route Handler for portfolio contact messages.
 * Connect Resend, Nodemailer, or Slack/Telegram webhook here for instant alerts.
 */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const message = String(body?.message ?? "").trim();

    if (
      name.length < 1 ||
      name.length > 120 ||
      email.length > 200 ||
      !EMAIL_RE.test(email) ||
      message.length < 6 ||
      message.length > 4000
    ) {
      return NextResponse.json(
        { error: "Please provide a valid name, email, and brief message." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId: `MSG-${Math.floor(1000 + Math.random() * 9000)}`,
        receivedAt: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
