"use client";

import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";
import { PHONE, PHONE_DISPLAY, SOCIAL } from "@/lib/site";
import { useSitePreferences } from "@/components/site-preferences";
import { NAV } from "@/components/navbar";

const social = [
  { name: "Instagram", href: SOCIAL.instagram, icon: FaInstagram },
  { name: "TikTok", href: SOCIAL.tiktok, icon: FaTiktok },
  { name: "Facebook", href: SOCIAL.facebook, icon: FaFacebookF },
];

export function SocialLinks() {
  return (
    <div className="flex gap-3">
      {social.map(({ name, href, icon: Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          className="grid size-11 place-items-center rounded-full border border-current/30 transition-colors hover:border-current"
        >
          <Icon className="size-5" />
        </a>
      ))}
    </div>
  );
}

export default function Footer() {
  const { t } = useSitePreferences();
  return (
    <footer className="bg-[#3d2818] pb-28 text-[#f7ecdc] md:pb-10">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-3 lg:px-8">
        <div className="flex items-start gap-4">
          <Image
            src="/logo.jpg"
            alt=""
            width={72}
            height={72}
            className="rounded-2xl"
          />
          <div>
            <p className="font-serif text-2xl font-bold">
              {t({ ar: "قافلة الشيماء", en: "Al-Shaimaa Convoy" })}
            </p>
            <p className="mt-1 text-sm leading-7 opacity-85">
              {t({
                ar: "لخدمات المعتمرين والزوار، الرياض، حي البطحاء",
                en: "Umrah and visitor services, Al-Batha, Riyadh",
              })}
            </p>
          </div>
        </div>
        <nav className="grid grid-cols-2 content-start gap-x-6">
          {NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-2 hover:underline"
            >
              {t(link.label)}
            </Link>
          ))}
        </nav>
        <div className="space-y-4">
          <a
            href={`tel:${PHONE}`}
            dir="ltr"
            className="inline-block text-2xl font-bold"
          >
            {PHONE_DISPLAY}
          </a>
          <SocialLinks />
        </div>
      </div>
      <p className="px-5 text-center text-sm opacity-75">
        {t({
          ar: "© 2026 الشيماء لخدمات العمرة والزوار. جميع الحقوق محفوظة.",
          en: "© 2026 Al-Shaimaa for Umrah and visitor services. All rights reserved.",
        })}
      </p>
    </footer>
  );
}
