import { NextResponse } from "next/server";
import { contactPayloadSchema } from "@/core/config/contact-schema";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 },
    );
  }

  const parsed = contactPayloadSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? "Invalid input.";
    return NextResponse.json({ ok: false, error: firstIssue }, { status: 400 });
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const forward = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "porto-template",
          receivedAt: new Date().toISOString(),
          ...parsed.data,
        }),
      });
      if (!forward.ok) {
        return NextResponse.json(
          { ok: false, error: "Failed to forward message to webhook." },
          { status: 502 },
        );
      }
    } catch {
      return NextResponse.json(
        { ok: false, error: "Contact webhook is currently unreachable." },
        { status: 502 },
      );
    }
  }

  return NextResponse.json({
    ok: true,
    message: webhookUrl
      ? "Message sent successfully."
      : "Message validated. Connect CONTACT_WEBHOOK_URL in .env to deliver emails.",
  });
}
