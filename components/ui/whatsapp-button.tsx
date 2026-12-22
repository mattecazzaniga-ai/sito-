import Image from "next/image";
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
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center overflow-hidden rounded-full shadow-[0_8px_24px_-8px_rgba(0,0,0,0.4)] transition-transform duration-200 ease-out hover:scale-110 active:scale-95 sm:bottom-7 sm:right-7"
    >
      <Image src="/images/icons/whatsapp.png" alt="" fill sizes="56px" className="object-cover" />
    </a>
  );
}
