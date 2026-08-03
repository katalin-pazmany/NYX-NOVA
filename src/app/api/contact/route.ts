import { NextResponse } from "next/server";
import { resend } from "@/lib/resend-client";

const TO_EMAIL = "pazmany.katalin2915@gmail.com";
const FROM_EMAIL = "Nyx Nova <onboarding@resend.dev>";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactPayload = {
  name: string;
  email: string;
  message: string;
};

function isValidPayload(body: unknown): body is ContactPayload {
  if (typeof body !== "object" || body === null) return false;
  const { name, email, message } = body as Record<string, unknown>;
  return (
    typeof name === "string" &&
    name.trim().length > 0 &&
    name.length <= 100 &&
    typeof email === "string" &&
    EMAIL_RE.test(email) &&
    email.length <= 200 &&
    typeof message === "string" &&
    message.trim().length > 0 &&
    message.length <= 5000
  );
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!isValidPayload(body)) {
    return NextResponse.json(
      { error: "Please fill in every field with a valid email." },
      { status: 400 }
    );
  }

  const name = body.name.trim();
  const message = body.message.trim();

  try {
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: body.email,
      subject: `New message from ${name} via Nyx Nova`,
      text: `From: ${name} <${body.email}>\n\n${message}`,
    });

    if (error) {
      console.error("[contact] resend send failed:", error);
      return NextResponse.json(
        { error: "Failed to send. Please try again or email directly." },
        { status: 500 }
      );
    }
  } catch (err) {
    console.error("[contact] resend send threw:", err);
    return NextResponse.json(
      { error: "Failed to send. Please try again or email directly." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
