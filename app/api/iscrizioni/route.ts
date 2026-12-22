import { NextResponse } from "next/server";
import { notifyOrganizer } from "@/lib/email";

export type IscrizionePayload = {
  azienda: string;
  referente: string;
  email: string;
  telefono: string;
  numeroSquadre: string;
  note?: string;
  privacyAccettata: boolean;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[\d\s+()./-]{6,}$/;

/**
 * Registration intake endpoint.
 *
 * Validates the payload (including the required privacy consent) and logs
 * it with a consent timestamp, then notifies the organizer by email. No
 * database is wired up yet — persist `payload` here once the future admin
 * dashboard (see /app/admin, "Iscrizioni") has storage to write to.
 */
export async function POST(request: Request) {
  let payload: Partial<IscrizionePayload>;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const requiredFields: (keyof IscrizionePayload)[] = ["azienda", "referente", "email", "telefono"];
  const missing = requiredFields.filter((field) => !payload[field]?.toString().trim());
  if (missing.length > 0) {
    return NextResponse.json({ ok: false, error: "missing_fields", fields: missing }, { status: 422 });
  }

  if (!EMAIL_PATTERN.test(String(payload.email))) {
    return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 422 });
  }

  if (!PHONE_PATTERN.test(String(payload.telefono))) {
    return NextResponse.json({ ok: false, error: "invalid_phone" }, { status: 422 });
  }

  if (!payload.privacyAccettata) {
    return NextResponse.json({ ok: false, error: "privacy_not_accepted" }, { status: 422 });
  }

  const record = {
    ...payload,
    consentedAt: new Date().toISOString(),
  };

  // TODO: persist `record` to the database once available.
  console.log("[iscrizioni] nuova richiesta di iscrizione", record);

  await notifyOrganizer(
    `Nuova iscrizione: ${payload.azienda}`,
    [
      `Azienda: ${payload.azienda}`,
      `Referente: ${payload.referente}`,
      `Email: ${payload.email}`,
      `Telefono: ${payload.telefono}`,
      payload.numeroSquadre ? `Numero di squadre: ${payload.numeroSquadre}` : null,
      payload.note ? `Note: ${payload.note}` : null,
      `Consenso privacy registrato il: ${record.consentedAt}`,
    ]
      .filter(Boolean)
      .join("\n")
  );

  return NextResponse.json({ ok: true });
}
