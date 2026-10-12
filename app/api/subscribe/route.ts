import { Resend } from "resend";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const segmentId = process.env.RESEND_SEGMENT_ID;

  if (!apiKey || !segmentId) {
    return Response.json(
      { error: "Newsletter is not configured yet." },
      { status: 503 },
    );
  }

  let body: { email?: unknown; company?: unknown };

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  if (typeof body.company === "string" && body.company.trim()) {
    return Response.json({ ok: true });
  }

  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return Response.json({ error: "Enter a valid email." }, { status: 400 });
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.contacts.create({
    email,
    unsubscribed: false,
    segments: [{ id: segmentId }],
  });

  if (error) {
    const alreadyExists = /already|exists|duplicate/i.test(error.message);

    if (!alreadyExists) {
      return Response.json(
        { error: "Could not subscribe. Try again." },
        { status: 502 },
      );
    }

    const { error: segmentError } = await resend.contacts.segments.add({
      email,
      segmentId,
    });

    if (segmentError && !/already|exists|duplicate/i.test(segmentError.message)) {
      return Response.json(
        { error: "Could not subscribe. Try again." },
        { status: 502 },
      );
    }
  }

  return Response.json({ ok: true });
}
