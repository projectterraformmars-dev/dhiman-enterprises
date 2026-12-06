import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().regex(/^[+]?[0-9 ()-]{8,18}$/),
  email: z.union([z.string().email().max(120), z.literal("")]).optional(),
  location: z.string().trim().min(2).max(100),
  interest: z.string().trim().min(2).max(100),
  message: z.string().trim().max(1500).optional(),
  consent: z.literal("yes"),
  website: z.string().optional()
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    // Honeypot: silently accept bots without storing or notifying.
    if (body?.website) return NextResponse.json({ ok: true });
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Please check the form fields and consent." }, { status: 400 });
    const { name, phone, email, location, interest, message } = parsed.data;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!supabaseUrl || !serviceKey) return NextResponse.json({ error: "Enquiry service is not configured yet. Please contact the business directly." }, { status: 503 });
    const db = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } });
    const { error } = await db.from("leads").insert({
      name, phone, email: email || null, location, interest, message: message || null,
      consent: true, consent_text: "I agree to the Privacy Policy and Terms, and consent to Dhiman Enterprises contacting me by phone, SMS, email or WhatsApp about this enquiry.",
      source: "website"
    });
    if (error) throw error;

    const tasks: Promise<unknown>[] = [];
    if (process.env.RESEND_API_KEY && process.env.LEAD_NOTIFICATION_EMAIL) {
      tasks.push(fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM || "Dhiman Enterprises <onboarding@resend.dev>",
          to: [process.env.LEAD_NOTIFICATION_EMAIL],
          subject: `New website enquiry: ${interest}`,
          text: `New enquiry for Dhiman Enterprises\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email || "Not provided"}\nLocation: ${location}\nInterest: ${interest}\nMessage: ${message || "Not provided"}\nConsent: Yes`
        })
      }));
    }
    if (process.env.WHATSAPP_ACCESS_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID && process.env.WHATSAPP_RECIPIENT_NUMBER) {
      tasks.push(fetch(`https://graph.facebook.com/v21.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          messaging_product: "whatsapp", to: process.env.WHATSAPP_RECIPIENT_NUMBER, type: "text",
          text: { body: `New website enquiry — Dhiman Enterprises\nName: ${name}\nPhone: ${phone}\nLocation: ${location}\nInterest: ${interest}\nMessage: ${message || "Not provided"}` }
        })
      }));
    }
    // A notification provider outage should not lose the saved lead.
    await Promise.allSettled(tasks);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "We couldn't submit your enquiry right now. Please try again shortly." }, { status: 500 });
  }
}