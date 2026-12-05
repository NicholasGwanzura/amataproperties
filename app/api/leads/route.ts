import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { company, email as emailConfig } from "@/config";
import { db } from "@/lib/db/index";
import { leads } from "@/lib/db/schema";

const optional = (schema: z.ZodString) =>
  z.preprocess((v) => (typeof v === "string" ? v.trim() : v), schema.optional().or(z.literal("")));

const leadSchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your name").max(100),
    phone: optional(z.string().max(30)),
    email: optional(z.string().email("Enter a valid email address").max(200)),
    interest: optional(z.string().max(100)),
    message: optional(z.string().max(2000)),
    website: z.string().optional(),
  })
  .refine((d) => !!d.phone || !!d.email, {
    message: "Provide a phone number or an email address",
    path: ["phone"],
  });

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, errors: { _form: ["Invalid request"] } }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success and do nothing.
  if (typeof (body as { website?: unknown })?.website === "string" && (body as { website: string }).website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, errors: parsed.error.flatten().fieldErrors }, { status: 400 });
  }
  const { name, phone = "", email = "", interest = "", message = "" } = parsed.data;

  // Track whether the lead reached at least one destination (DB or inbox).
  let delivered = false;

  // Store the lead when a database is available (skipped silently otherwise).
  if (db) {
    try {
      await db.insert(leads).values({
        name,
        phone: phone || "",
        email: email || "",
        notes: [interest && `Topic: ${interest}`, message].filter(Boolean).join("\n") || null,
        source: "website-contact",
      });
      delivered = true;
    } catch (error) {
      console.error("Failed to store lead", error);
    }
  }

  // Notify the sales inbox.
  if (!emailConfig.apiKey) {
    console.warn("RESEND_API_KEY is not set; lead notification email not sent.");
  } else {
    try {
      const lines = [
        `Name: ${name}`,
        phone ? `Phone: ${phone}` : null,
        email ? `Email: ${email}` : null,
        interest ? `Topic: ${interest}` : null,
        "",
        message || "(no message)",
      ].filter((l): l is string => l !== null);
      const text = lines.join("\n");
      await new Resend(emailConfig.apiKey).emails.send({
        from: `${emailConfig.fromName} <${emailConfig.from}>`,
        to: company.email,
        ...(email ? { replyTo: email } : {}),
        subject: `New website enquiry from ${name.replace(/[\r\n]+/g, " ")}`,
        text,
        html: `<p>${escapeHtml(text).replace(/\n/g, "<br>")}</p>`,
      });
      delivered = true;
    } catch (error) {
      console.error("Failed to send lead notification email", error);
    }
  }

  // In production, never tell a visitor "thanks" when the enquiry went nowhere:
  // the form then shows an error and they can fall back to WhatsApp or a call.
  if (!delivered && process.env.NODE_ENV === "production") {
    console.error("Lead not delivered: no database insert and no email sent", { name });
    return NextResponse.json(
      { ok: false, errors: { _form: ["We couldn't send your enquiry. Please call or WhatsApp us."] } },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
