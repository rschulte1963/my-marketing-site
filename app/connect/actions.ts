"use server";

/**
 * Connect form handler. Sends each inquiry by email through Resend's REST API.
 *
 * Environment variables (set in Vercel; pull locally with `vercel env pull`):
 * - RESEND_API_KEY      required. A Resend API key with sending access.
 * - CONTACT_FROM_EMAIL  optional. Sender on a domain verified in Resend.
 *                       Defaults to "Robert Schulte website <contact@robertschulte.com>".
 */

const TO = "rjs@robertschulte.com";
const DEFAULT_FROM = "Robert Schulte website <contact@robertschulte.com>";

/** Inquiry types the form may submit. Must match the topic labels in content/connect.mdx. */
const TOPICS = ["Advisory / Board", "Partnership", "General"] as const;

const LIMITS = { name: 200, email: 254, company: 200, message: 5000 } as const;

export type ContactField = "name" | "email" | "company" | "message";

export type ContactState =
  | { status: "idle" }
  | { status: "sent" }
  | {
      status: "error";
      /** "invalid": fix the highlighted fields. "failed": sending failed. */
      reason: "invalid" | "failed";
      fieldErrors: Partial<Record<ContactField, string>>;
      /** What the visitor typed, so the form can be refilled. */
      values: Partial<Record<ContactField, string>>;
    };

function field(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

/** Collapse line breaks and control characters in single-line fields. */
function singleLine(value: string): string {
  return value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim();
}

export async function sendInquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real visitors never see or fill this field. Pretend success so bots move on.
  if (field(formData, "website")) return { status: "sent" };

  const topicRaw = field(formData, "topic");
  const topic = (TOPICS as readonly string[]).includes(topicRaw) ? topicRaw : "General";
  const values = {
    name: singleLine(field(formData, "name")),
    email: singleLine(field(formData, "email")),
    company: singleLine(field(formData, "company")),
    message: field(formData, "message"),
  };

  const fieldErrors: Partial<Record<ContactField, string>> = {};
  if (!values.name) fieldErrors.name = "Please enter your name.";
  else if (values.name.length > LIMITS.name) fieldErrors.name = "Please shorten your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) || values.email.length > LIMITS.email)
    fieldErrors.email = "Please enter a valid email address.";
  if (values.company.length > LIMITS.company) fieldErrors.company = "Please shorten the company name.";
  if (!values.message) fieldErrors.message = "Please enter a message.";
  else if (values.message.length > LIMITS.message)
    fieldErrors.message = `Please keep your message under ${LIMITS.message.toLocaleString("en-US")} characters.`;

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", reason: "invalid", fieldErrors, values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Connect form: RESEND_API_KEY is not set, so the inquiry was not sent.");
    return { status: "error", reason: "failed", fieldErrors: {}, values };
  }

  const text = [
    `Inquiry type: ${topic}`,
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Company / Organization: ${values.company || "(not given)"}`,
    "",
    values.message,
    "",
    "-- Sent from the Connect form on robertschulte.com. Reply to this email to answer the sender.",
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
        to: [TO],
        reply_to: values.email,
        subject: `${topic} inquiry from ${values.name}`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      console.error(`Connect form: Resend returned ${res.status}: ${await res.text()}`);
      return { status: "error", reason: "failed", fieldErrors: {}, values };
    }
  } catch (error) {
    console.error("Connect form: could not reach Resend.", error);
    return { status: "error", reason: "failed", fieldErrors: {}, values };
  }

  return { status: "sent" };
}
