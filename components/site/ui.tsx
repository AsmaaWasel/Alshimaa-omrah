"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { GREETING, PHONE, whatsapp, type Text } from "@/lib/site";
import { useSitePreferences } from "@/components/site-preferences";

const button =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-bold transition-colors";
export const primaryButton = `${button} bg-primary text-primary-foreground hover:bg-primary/90`;
export const outlineButton = `${button} border border-primary/35 bg-card text-primary hover:border-primary`;

export const goldButton = `${button} bg-gold text-night hover:bg-[#edbf6c]`;
export const darkButton = `${button} border border-[#f0dfc4]/50 text-[#fff8ec] hover:border-[#fff8ec]`;

export function WhatsAppLink({
  message = GREETING,
  label,
  className = primaryButton,
}: {
  message?: Text;
  label: Text;
  className?: string;
}) {
  const { t } = useSitePreferences();
  return (
    <a
      href={whatsapp(t(message))}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <FaWhatsapp className="size-5 shrink-0" />
      {t(label)}
    </a>
  );
}

export function CallLink({ className = outlineButton }: { className?: string }) {
  const { t } = useSitePreferences();
  return (
    <a href={`tel:${PHONE}`} className={className}>
      <FaPhoneAlt className="size-4 shrink-0" />
      {t({ ar: "اتصل بنا", en: "Call us" })}
    </a>
  );
}

export function Section({
  id,
  title,
  text,
  dark = false,
  children,
}: {
  id?: string;
  title: Text;
  text?: Text;
  dark?: boolean;
  children: React.ReactNode;
}) {
  const { t } = useSitePreferences();
  return (
    <section
      id={id}
      className={`scroll-mt-16 py-12 lg:py-16 ${dark ? "bg-night" : ""}`}
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <h2 className={`font-serif text-[2rem] font-bold leading-normal md:text-[2.6rem] ${dark ? "text-[#fff8ec]" : "text-foreground"}`}>
          {t(title)}
        </h2>
        {text && (
          <p className={`mt-2 max-w-2xl leading-8 ${dark ? "text-[#f0dfc4]" : "text-muted-foreground"}`}>
            {t(text)}
          </p>
        )}
        <div className="mt-7">{children}</div>
      </div>
    </section>
  );
}

// حركة خفيفة مع النزول. المحتوى ظاهر دايمًا حتى قبل تحميل الجافاسكربت.
export function Rise({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ y: 24 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "0px 0px -40px" }}
      transition={reduced ? { duration: 0 } : { duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  );
}

export function PageHeader({
  title,
  text,
  image,
  imageAlt,
  children,
}: {
  title: Text;
  text: Text;
  image: string;
  imageAlt: Text;
  children: React.ReactNode;
}) {
  const { t } = useSitePreferences();
  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden bg-night text-[#fff8ec]"
    >
      <div className="islamic-pattern absolute inset-0 -z-10 opacity-50" />
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-8 md:grid-cols-2 lg:gap-12 lg:px-8 lg:py-14">
        <div>
          <Link
            href="/"
            className="text-sm font-semibold text-gold hover:underline"
          >
            {t({ ar: "الرئيسية", en: "Home" })}
          </Link>
          <h1 className="mt-3 font-serif text-4xl font-bold leading-normal lg:text-5xl lg:leading-normal">
            {t(title)}
          </h1>
          <p className="mt-4 text-lg leading-8 text-[#f0dfc4]">
            {t(text)}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">{children}</div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl">
          <HeroImage src={image} alt={t(imageAlt)} />
        </div>
      </div>
    </section>
  );
}

export function HeroImage({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      preload
      sizes="(max-width: 768px) 100vw, 560px"
      className="slow-zoom object-cover"
    />
  );
}
