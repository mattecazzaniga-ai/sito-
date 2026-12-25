import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "@/components/icons/social-icons";
import { contact, footerLinks, legalEntity, siteConfig } from "@/content/site";

export function Footer() {
  return (
    <footer className="bg-white text-ink">
      <div className="container-page grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:py-20">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <Image
              src="/images/logo-mark-color.png"
              alt=""
              width={515}
              height={261}
              className="h-8 w-auto"
            />
            <span className="font-display text-2xl font-bold uppercase tracking-tight text-ink">
              Aziende<span className="text-green">In</span>Campo
            </span>
          </div>
          {siteConfig.organizer ? (
            <p className="max-w-xs text-sm leading-relaxed text-neutral-600">
              Evento organizzato da <span className="text-ink">{siteConfig.organizer}</span>.
            </p>
          ) : null}
          <div className="flex items-center gap-3 pt-2">
            <SocialLink href={`https://wa.me/${contact.phone.replace(/\D/g, "")}`} label="WhatsApp">
              <WhatsAppIcon size={18} />
            </SocialLink>
            <SocialLink href={contact.instagram} label="Instagram">
              <InstagramIcon size={18} />
            </SocialLink>
            <SocialLink href={contact.tiktok} label="TikTok">
              <TikTokIcon size={18} />
            </SocialLink>
            <SocialLink href={`mailto:${contact.email}`} label="Email">
              <Mail size={18} />
            </SocialLink>
          </div>
        </div>

        {footerLinks.columns.map((column) => (
          <div key={column.title} className="flex flex-col gap-3">
            <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-neutral-600">
              {column.title}
            </span>
            <ul className="flex flex-col gap-2.5">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-600 transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="flex flex-col gap-3">
          <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-neutral-600">
            Contatti
          </span>
          <a href={`mailto:${contact.email}`} className="text-sm text-neutral-600 hover:text-ink">
            {contact.email}
          </a>
          <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="text-sm text-neutral-600 hover:text-ink">
            {contact.phone}
          </a>
        </div>
      </div>

      <div className="border-t border-neutral-200">
        {/* Extra bottom padding keeps the fixed WhatsApp button (56px + offset) from covering this row. */}
        <div className="container-page flex flex-col-reverse items-center justify-between gap-4 py-6 pb-[92px] text-xs text-neutral-600 sm:flex-row sm:pb-[100px]">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. Tutti i diritti riservati.</p>
          {legalEntity.ragioneSociale || siteConfig.organizer ? (
            <p>
              {legalEntity.ragioneSociale ?? `Un progetto ${siteConfig.organizer}`}
              {legalEntity.piva ? ` — P.IVA ${legalEntity.piva}` : ""}
            </p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition-all duration-300 hover:-translate-y-0.5 hover:border-green hover:bg-green hover:text-white"
    >
      {children}
    </a>
  );
}
