// Web3Forms delivers Contact & Request-a-Demo submissions to your inbox with
// no backend. Create a free access key at https://web3forms.com (you enter the
// destination email there, so the recipient is fixed server-side). Put the key
// in a ".env" file as VITE_WEB3FORMS_ACCESS_KEY (see .env.example).
//
// When the key is missing we fall back to opening the visitor's mail client
// with a pre-filled message so nothing is lost.
import { SITE_EMAIL } from "@/lib/site-contact";

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;

export const RECIPIENT_EMAIL =
  (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) ?? SITE_EMAIL;

export const web3formsConfigured = Boolean(ACCESS_KEY);

export type LeadResult = "sent" | "mailto";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

/**
 * Sends a lead (contact / demo request) as an email via Web3Forms.
 *
 * @param subject  Email subject line.
 * @param fields   Ordered key/value pairs shown in the email body. Keys are
 *                 human-readable labels (e.g. "Full name").
 */
export async function sendLeadEmail(
  subject: string,
  fields: Record<string, string>,
): Promise<LeadResult> {
  const filled = Object.fromEntries(
    Object.entries(fields).filter(([, v]) => v && v.trim() !== ""),
  );
  const body = Object.entries(filled)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");

  if (ACCESS_KEY) {
    const res = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        subject,
        from_name: "AFS International Website",
        // Individual fields appear as their own rows in the email…
        ...filled,
        // …and a combined plaintext block as a fallback / summary.
        message: body,
      }),
    });
    const data = (await res.json().catch(() => ({ success: false }))) as {
      success?: boolean;
      message?: string;
    };
    if (!res.ok || !data.success) {
      throw new Error(data.message ?? "Web3Forms submission failed");
    }
    return "sent";
  }

  // Fallback — open the visitor's email client with everything pre-filled.
  const mailto = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
  if (typeof window !== "undefined") {
    window.location.href = mailto;
  }
  return "mailto";
}
