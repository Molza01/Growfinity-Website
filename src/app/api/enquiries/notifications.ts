import { siteConfig } from "@/config/site";
import { recordAcceptance } from "./storage";

type Recipient = "team" | "customer";
type Brief = {
  _id: string;
  name: string;
  email: string;
  service: string;
  message: string;
  createdAt: Date;
  emailIds?: Partial<Record<Recipient, string>>;
};

function buildEmail(brief: Brief, recipient: Recipient) {
  const team = siteConfig.contact.email;
  const reference = brief._id.slice(0, 10).toUpperCase();
  if (recipient === "team") {
    return {
      to: [team],
      reply_to: brief.email,
      subject: `New enquiry · ${brief.service} · ${reference}`,
      text: [
        `Name: ${brief.name}`,
        `Email: ${brief.email}`,
        `Service: ${brief.service}`,
        `Received: ${brief.createdAt.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST`,
        `Reference: ${reference}`,
        "",
        "Project notes",
        brief.message,
      ].join("\n"),
    };
  }

  // Only include the validated service and generated reference in external receipts.
  return {
    to: [brief.email],
    reply_to: team,
    subject: `Growfinity received your enquiry · ${reference}`,
    text: [
      "Thanks for getting in touch with Growfinity.",
      "",
      `We received your enquiry about ${brief.service}. Our team will review your brief and get back to you by email.`,
      "",
      "Have a website, a launch date or an example you’d like us to see? Reply here and we’ll add it to your brief.",
      "",
      `Your reference: ${reference}`,
      siteConfig.name,
      siteConfig.contact.phoneDisplay,
      team,
    ].join("\n"),
  };
}

async function send(brief: Brief, recipient: Recipient, key: string, from: string) {
  if (brief.emailIds?.[recipient]) return;
  const body = JSON.stringify({ from, ...buildEmail(brief, recipient) });
  for (let attempt = 0; attempt < 2; attempt++) {
    if (attempt) await new Promise(resolve => setTimeout(resolve, 1500));
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `enquiry/${brief._id}/${recipient}`,
      },
      body,
      signal: AbortSignal.timeout(5000),
    }).catch(() => null);
    if (!response || [408, 409, 429].includes(response.status) || response.status >= 500) continue;
    if (!response.ok) throw new Error("Email rejected");
    const { id } = await response.json();
    if (typeof id !== "string" || !id) throw new Error("Missing email ID");
    await recordAcceptance(brief._id, recipient, id);
    return;
  }
  throw new Error("Email provider unavailable");
}

export async function notify(brief: Brief) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM;
  if (!key || !from) {
    console.error("Enquiry saved. Set RESEND_API_KEY and ENQUIRY_FROM to enable emails.");
    return;
  }
  await Promise.all((["team", "customer"] as const).map(async recipient => {
    try {
      await send(brief, recipient, key, from);
    } catch {
      console.error("Unconfirmed enquiry email", recipient, brief._id);
    }
  }));
}
