"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CheckboxField, SelectField, TextField, TextareaField } from "@/components/ui/form-field";
import { contact } from "@/content/site";

type RequestType = "generico" | "partnership" | "evento";

type FormState = {
  nome: string;
  email: string;
  tipo: RequestType;
  messaggio: string;
  privacyAccettata: boolean;
};

function buildInitialState(tipo: RequestType): FormState {
  return { nome: "", email: "", tipo, messaggio: "", privacyAccettata: false };
}

function readTipoFromParams(value: string | null): RequestType {
  if (value === "partnership" || value === "evento") return value;
  return "generico";
}

function buildWhatsappFallbackLink(form: FormState) {
  const digits = contact.phone.replace(/\D/g, "");
  const lines = [
    "Ciao! Ho provato a scrivervi dal sito ma non sono riuscito a inviare il modulo contatti.",
    `Nome: ${form.nome || "-"}`,
    `Email: ${form.email || "-"}`,
    `Messaggio: ${form.messaggio || "-"}`,
  ];
  return `https://wa.me/${digits}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialTipo = readTipoFromParams(searchParams.get("tipo"));
  const [form, setForm] = useState<FormState>(() => buildInitialState(initialTipo));
  const [privacyError, setPrivacyError] = useState<string | undefined>();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    if (!form.privacyAccettata) {
      setPrivacyError("Devi accettare l'informativa privacy per continuare.");
      return;
    }
    setPrivacyError(undefined);

    setStatus("submitting");
    try {
      const response = await fetch("/api/contatti", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error("failed");
      setStatus("success");
      setForm(buildInitialState(form.tipo));
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-start gap-3 rounded-3xl border border-neutral-200 bg-white p-8" role="status">
        <CheckCircle2 className="h-8 w-8 text-green" aria-hidden="true" />
        <h3 className="font-display text-xl font-semibold uppercase text-ink">Messaggio inviato</h3>
        <p className="text-sm text-neutral-600">Ti risponderemo il prima possibile.</p>
        <Button variant="secondary" onClick={() => setStatus("idle")}>
          Invia un altro messaggio
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 rounded-3xl border border-neutral-200 bg-white p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Nome"
          name="nome"
          required
          autoComplete="name"
          value={form.nome}
          onChange={(e) => update("nome", e.target.value)}
        />
        <TextField
          label="Email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
        />
      </div>
      <SelectField
        label="Tipo di richiesta"
        name="tipo"
        value={form.tipo}
        onChange={(e) => update("tipo", e.target.value as FormState["tipo"])}
      >
        <option value="generico">Informazioni generali</option>
        <option value="partnership">Diventare partner / sponsor</option>
        <option value="evento">Evento aziendale personalizzato</option>
      </SelectField>
      <TextareaField
        label="Messaggio"
        name="messaggio"
        required
        rows={5}
        value={form.messaggio}
        onChange={(e) => update("messaggio", e.target.value)}
      />
      <CheckboxField
        label={
          <>
            Ho letto l&rsquo;{" "}
            <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-green">
              informativa privacy
            </a>
          </>
        }
        name="privacyAccettata"
        required
        checked={form.privacyAccettata}
        onChange={(e) => {
          update("privacyAccettata", e.target.checked);
          if (e.target.checked) setPrivacyError(undefined);
        }}
        error={privacyError}
      />
      {status === "error" ? (
        <div role="alert" className="flex flex-col gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          <span className="flex items-start gap-3">
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            Qualcosa è andato storto.
          </span>
          <a
            href={buildWhatsappFallbackLink(form)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline underline-offset-2"
          >
            Scrivici su WhatsApp →
          </a>
        </div>
      ) : null}
      <Button type="submit" size="lg" disabled={status === "submitting"} className="w-full sm:w-auto">
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Invio in corso
          </>
        ) : (
          "Invia messaggio"
        )}
      </Button>
    </form>
  );
}
