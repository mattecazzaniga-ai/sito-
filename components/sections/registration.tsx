"use client";

import { useRef, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Check, CheckCircle2, Loader2, TriangleAlert } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { CheckboxField, SelectField, TextField, TextareaField } from "@/components/ui/form-field";
import { contact, registrationIncludes } from "@/content/site";
import { EASE_OUT } from "@/lib/motion";

type FormState = {
  azienda: string;
  referente: string;
  email: string;
  telefono: string;
  numeroSquadre: string;
  note: string;
  privacyAccettata: boolean;
};

const initialState: FormState = {
  azienda: "",
  referente: "",
  email: "",
  telefono: "",
  numeroSquadre: "1",
  note: "",
  privacyAccettata: false,
};

type Errors = Partial<Record<keyof FormState, string>>;
type Status = "idle" | "submitting" | "success" | "error";

function buildWhatsappFallbackLink(form: FormState) {
  const digits = contact.phone.replace(/\D/g, "");
  const lines = [
    "Ciao! Ho provato a iscrivere la mia azienda dal sito ma non sono riuscito a inviare il modulo.",
    `Azienda: ${form.azienda || "-"}`,
    `Referente: ${form.referente || "-"}`,
    `Email: ${form.email || "-"}`,
    `Telefono: ${form.telefono || "-"}`,
    `Numero di squadre: ${form.numeroSquadre}`,
  ];
  if (form.note.trim()) lines.push(`Note: ${form.note}`);
  return `https://wa.me/${digits}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function Registration() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validate(current: FormState): Errors {
    const next: Errors = {};
    if (!current.azienda.trim()) next.azienda = "Inserisci il nome dell'azienda.";
    if (!current.referente.trim()) next.referente = "Inserisci il nome del referente.";
    if (!current.email.trim()) {
      next.email = "Inserisci un indirizzo email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(current.email)) {
      next.email = "L'indirizzo email non sembra valido.";
    }
    if (!current.telefono.trim()) next.telefono = "Inserisci un numero di telefono.";
    if (!current.privacyAccettata) next.privacyAccettata = "Devi accettare l'informativa privacy per continuare.";
    return next;
  }

  function handleBlur(field: keyof FormState) {
    const fieldErrors = validate(form);
    setErrors((prev) => ({ ...prev, [field]: fieldErrors[field] }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const fieldErrors = validate(form);
    setErrors(fieldErrors);

    if (Object.keys(fieldErrors).length > 0) {
      setStatus("error");
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/iscrizioni", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error("request_failed");
      setStatus("success");
      setForm(initialState);
      setErrors({});
    } catch {
      setStatus("error");
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
    }
  }

  const hasValidationErrors = status === "error" && Object.keys(errors).length > 0;
  const isNetworkError = status === "error" && Object.keys(errors).length === 0;

  return (
    <section id="iscrizione" className="section-y bg-neutral-100">
      <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Iscrizione"
            title="La prossima squadra potrebbe essere la tua."
            description="Non serve organizzare tutto da zero e non serve una squadra di professionisti. Basta coinvolgere i colleghi, scegliere chi scende in campo e prepararsi a vivere una giornata diversa dal solito. Tu pensa a formare la squadra: al resto pensiamo noi, compreso quello che trovi qui sotto."
          />
          <Reveal delay={0.08}>
            <ul className="flex flex-col gap-3">
              {registrationIncludes.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-neutral-700 sm:text-base">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-green" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          {registrationIncludes.price ? (
            <Reveal delay={0.12}>
              <p className="font-display text-lg font-bold text-ink">{registrationIncludes.price}</p>
            </Reveal>
          ) : null}
        </div>

        <Reveal>
          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="flex flex-col items-start gap-4 rounded-3xl border border-neutral-200 bg-white p-10"
              role="status"
            >
              <CheckCircle2 className="h-10 w-10 text-green" aria-hidden="true" />
              <h3 className="font-display text-2xl font-semibold uppercase text-ink">Richiesta ricevuta!</h3>
              <p className="text-neutral-600">Ti ricontattiamo entro 24 ore.</p>
              <Button variant="secondary" onClick={() => setStatus("idle")}>
                Invia un&rsquo;altra iscrizione
              </Button>
            </motion.div>
          ) : (
            <form
              noValidate
              onSubmit={handleSubmit}
              className="flex flex-col gap-5 rounded-3xl border border-neutral-200 bg-white p-6 sm:p-8"
            >
              <div>
                <h3 className="font-display text-2xl font-bold uppercase text-ink">Porta la tua azienda in campo.</h3>
                <p className="mt-1 text-sm text-neutral-600">
                  Lascia i tuoi dati: ti ricontattiamo entro 24 ore con tutti i dettagli.
                </p>
              </div>

              {hasValidationErrors ? (
                <div
                  ref={errorSummaryRef}
                  tabIndex={-1}
                  role="alert"
                  className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600"
                >
                  <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Controlla i campi evidenziati qui sotto prima di inviare il form.</span>
                </div>
              ) : null}

              {isNetworkError ? (
                <div
                  ref={errorSummaryRef}
                  tabIndex={-1}
                  role="alert"
                  className="flex flex-col gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600"
                >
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

              <div className="grid gap-5 sm:grid-cols-2">
                <TextField
                  label="Nome azienda"
                  name="azienda"
                  required
                  autoComplete="organization"
                  value={form.azienda}
                  onChange={(e) => update("azienda", e.target.value)}
                  onBlur={() => handleBlur("azienda")}
                  error={errors.azienda}
                />
                <TextField
                  label="Referente"
                  name="referente"
                  required
                  autoComplete="name"
                  value={form.referente}
                  onChange={(e) => update("referente", e.target.value)}
                  onBlur={() => handleBlur("referente")}
                  error={errors.referente}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <TextField
                  label="Email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  onBlur={() => handleBlur("email")}
                  error={errors.email}
                />
                <TextField
                  label="Telefono"
                  name="telefono"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={form.telefono}
                  onChange={(e) => update("telefono", e.target.value)}
                  onBlur={() => handleBlur("telefono")}
                  error={errors.telefono}
                />
              </div>

              <SelectField
                label="Numero di squadre"
                name="numeroSquadre"
                value={form.numeroSquadre}
                onChange={(e) => update("numeroSquadre", e.target.value)}
              >
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3+">3+</option>
              </SelectField>

              <TextareaField
                label="Note"
                name="note"
                placeholder="Richieste particolari, disponibilità..."
                value={form.note}
                onChange={(e) => update("note", e.target.value)}
                rows={4}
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
                onChange={(e) => update("privacyAccettata", e.target.checked)}
                onBlur={() => handleBlur("privacyAccettata")}
                error={errors.privacyAccettata}
              />

              <Button
                type="submit"
                size="lg"
                disabled={status === "submitting"}
                className="mt-2 w-full sm:w-auto"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Invio in corso
                  </>
                ) : (
                  "Voglio partecipare"
                )}
              </Button>

              <a
                href={`https://wa.me/${contact.phone.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center text-sm font-medium text-neutral-500 underline underline-offset-2 hover:text-green"
              >
                Preferisci parlare con noi? Scrivici su WhatsApp →
              </a>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
