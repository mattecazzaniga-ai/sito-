import { contact } from "@/content/site";

/**
 * Organizer notification email. No email provider is configured in this
 * environment: when RESEND_API_KEY and RESEND_FROM are set (both read at
 * request time, not build time), it sends via the Resend API; otherwise it
 * logs the notification so nothing is silently lost while credentials are
 * missing. Wire real credentials via environment variables to enable
 * delivery — no code change needed.
 */
export async function notifyOrganizer(subject: string, text: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;

  if (!apiKey || !from) {
    console.warn("[notifyOrganizer] RESEND_API_KEY/RESEND_FROM non configurate: notifica non inviata.", {
      subject,
      text,
    });
    return;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: contact.notificationRecipient,
        subject,
        text,
      }),
    });

    if (!response.ok) {
      console.error("[notifyOrganizer] invio fallito", await response.text());
    }
  } catch (error) {
    console.error("[notifyOrganizer] errore di rete nell'invio", error);
  }
}
