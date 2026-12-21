"use client";

import { MessageCircle } from "lucide-react";
import { contact } from "@/lib/content";

export function WhatsAppButton() {
  const digits = contact.phone.replace(/\D/g, "");
  const message = encodeURIComponent("Ciao! Vorrei avere informazioni su Aziende in Campo.");

  return (
    <a
      href={`https://wa.me/${digits}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Scrivici su WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform duration-200 ease-out hover:scale-110 active:scale-95 sm:bottom-7 sm:right-7"
    >
      <MessageCircle className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
    </a>
  );
}
