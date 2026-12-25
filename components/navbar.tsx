"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useSitePreferences } from "./site-preferences";
import { primaryButton, WhatsAppLink } from "./site/ui";

export const NAV = [
  { href: "/", label: { ar: "الرئيسية", en: "Home" } },
  { href: "/vip", label: { ar: "باقة VIP", en: "VIP" } },
  { href: "/economic", label: { ar: "الباقة الاقتصادية", en: "Economy" } },
  { href: "/buses", label: { ar: "الباصات", en: "Buses" } },
  { href: "/contact", label: { ar: "تواصل معنا", en: "Contact" } },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { locale, toggleLocale, t } = useSitePreferences();

  return (
    <header className="sticky top-0 z-50 border-b border-primary/15 bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 lg:h-[76px] lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => setIsOpen(false)}
        >
          <Image
            src="/logo.jpg"
            alt=""
            width={48}
            height={48}
            priority
            className="rounded-full border-2 border-primary"
          />
          <span>
            <span className="block font-serif text-xl font-bold leading-tight text-primary">
              {t({ ar: "قافلة الشيماء", en: "Al-Shaimaa" })}
            </span>
            <span className="block text-xs text-muted-foreground">
              {t({
                ar: "لخدمات المعتمرين والزوار",
                en: "Umrah & visitor services",
              })}
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className="font-semibold text-muted-foreground transition-colors hover:text-primary aria-[current=page]:text-primary"
            >
              {t(link.label)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            className="min-h-11 rounded-full border border-primary/25 px-4 text-sm font-bold text-primary"
          >
            {locale === "ar" ? "EN" : "عربي"}
          </button>
          <div className="hidden lg:block">
            <WhatsAppLink
              label={{ ar: "احجز عبر واتساب", en: "Book on WhatsApp" }}
              className={primaryButton}
            />
          </div>
          <button
            type="button"
            aria-label={t({ ar: "القائمة", en: "Menu" })}
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
            className="grid size-11 place-items-center rounded-full border border-primary/25 text-primary lg:hidden"
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {isOpen && (
        <nav className="flex flex-col border-t border-primary/15 bg-background px-5 py-3 lg:hidden">
          {NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="py-3 font-semibold"
            >
              {t(link.label)}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
