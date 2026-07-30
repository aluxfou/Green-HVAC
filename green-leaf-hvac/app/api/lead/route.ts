import { NextResponse } from "next/server";

/**
 * Lead intake endpoint.
 *
 * Wire this to your actual destination:
 *  - Email: Resend / SendGrid / Postmark
 *  - CRM: HubSpot, GoHighLevel, Jobber, ServiceTitan webhook
 *  - Sheet: Google Sheets via Apps Script webhook
 *  - Or simplest for lead-gen: forward to a Zapier/Make webhook URL
 *
 * NOTE: If you deploy fully static (`output: "export"`), API routes
 * are unavailable — point the form at Formspree/Zapier instead
 * (see ContactForm.tsx, ENDPOINT constant).
 */
export async function POST(req: Request) {
  try {
    const lead = await req.json();

    // Honeypot check — bots fill the hidden "company" field
    if (lead.company) {
      return NextResponse.json({ ok: true }); // silently discard
    }

    // Minimal server-side validation
    if (!lead.name || !lead.phone || !lead.service) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields." },
        { status: 400 }
      );
    }

    // TODO: replace with your delivery mechanism, e.g.:
    // await fetch(process.env.LEAD_WEBHOOK_URL!, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(lead),
    // });
    console.log("New lead:", lead);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please call us instead." },
      { status: 500 }
    );
  }
}
