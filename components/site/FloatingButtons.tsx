"use client";

import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { GREETING, PHONE, whatsapp } from "@/lib/site";
import { useSitePreferences } from "@/components/site-preferences";

const base =
  "grid size-14 place-items-center rounded-full text-white shadow-xl transition-transform hover:scale-105 md:size-16";

export default function FloatingButtons() {
  const { t } = useSitePreferences();
  return (
    <div className="fixed bottom-5 left-4 z-40 grid gap-3 md:left-6">
      <a
        href={`tel:${PHONE}`}
        aria-label={t({ ar: "اتصل بنا", en: "Call us" })}
        className={`${base} bg-[#a97f12]`}
      >
        <FaPhoneAlt className="size-6" />
      </a>
      <a
        href={whatsapp(t(GREETING))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t({ ar: "واتساب", en: "WhatsApp" })}
        className={`${base} whatsapp-pulse bg-[#25D366]`}
      >
        <FaWhatsapp className="size-8" />
      </a>
    </div>
  );
}
