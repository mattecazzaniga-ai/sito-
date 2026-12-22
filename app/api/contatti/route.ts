import { NextResponse } from "next/server";
import { notifyOrganizer } from "@/lib/email";

export type ContattoPayload = {
  nome: string;
  email: string;
  messaggio: string;
  tipo: "generico" | "partnership" | "evento";
  privacyAccettata: boolean;
};

const TIPO_LABELS: Record<ContattoPayload["tipo"], string> = {
  generico: "Informazioni generali",
  partnership: "Diventare partner / sponsor",
  evento: "Evento aziendale personalizzato",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Generic + partnership contact intake. Same pattern as /api/iscrizioni:
 * validates (including the required privacy consent), logs with a consent
 * timestamp and notifies the organizer by email. Not persisted anywhere
 * yet — see the TODO below.
 */
export async function POST(request: Request) {
  let payload: Partial<ContattoPayload>;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  if (!payload.nome?.trim() || !payload.email?.trim() || !payload.messaggio?.trim()) {
    return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 422 });
  }

  if (!EMAIL_PATTERN.test(String(payload.email))) {
    return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 422 });
  }

  if (!payload.privacyAccettata) {
    return NextResponse.json({ ok: false, error: "privacy_not_accepted" }, { status: 422 });
  }

  const record = {
    ...payload,
    consentedAt: new Date().toISOString(),
  };

  // TODO: forward to the organizer's inbox / CRM once available.
  console.log("[contatti] nuovo messaggio", record);

  const tipoLabel = TIPO_LABELS[payload.tipo as ContattoPayload["tipo"]] ?? TIPO_LABELS.generico;

  await notifyOrganizer(
    `Nuovo messaggio (${payload.tipo ?? "generico"}): ${payload.nome}`,
    [
      `Nome: ${payload.nome}`,
      `Email: ${payload.email}`,
      `Tipo: ${tipoLabel}`,
      `Messaggio: ${payload.messaggio}`,
      `Consenso privacy registrato il: ${record.consentedAt}`,
    ].join("\n")
  );

  return NextResponse.json({ ok: true });
}
