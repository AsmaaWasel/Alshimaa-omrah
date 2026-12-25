"use client";

import Image from "next/image";
import { useSitePreferences } from "@/components/site-preferences";

// light: نسخة الخلفية الغامقة
export default function Logo({
  light = false,
  className,
}: {
  light?: boolean;
  className: string;
}) {
  const { locale } = useSitePreferences();
  return (
    <Image
      src={light ? "/brand/logo-horizontal-light.svg" : "/brand/logo-horizontal.svg"}
      alt={
        locale === "ar"
          ? "قافلة الشيماء لخدمات المعتمرين والزوار"
          : "Al-Shaimaa Convoy, Umrah and visitor services"
      }
      width={356}
      height={112}
      unoptimized
      loading="eager"
      className={className}
    />
  );
}
