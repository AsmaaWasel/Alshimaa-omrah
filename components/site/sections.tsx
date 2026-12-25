"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import {
  BUSES,
  FAQS,
  HOTELS,
  NOTES,
  PACKAGES,
  type Hotel,
  type PackageId,
} from "@/lib/site";
import { useSitePreferences } from "@/components/site-preferences";
import Gallery from "./Gallery";
import { outlineButton, Rise, Section, WhatsAppLink } from "./ui";

export function Packages({ except }: { except?: PackageId }) {
  const { t } = useSitePreferences();
  const packages = PACKAGES.filter((item) => item.id !== except);
  return (
    <Section
      id="packages"
      title={
        except
          ? { ar: "باقات أخرى", en: "Other packages" }
          : { ar: "اختر طريقة رحلتك", en: "Choose how you travel" }
      }
    >
      <div
        className={`grid gap-5 ${except ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"}`}
      >
        {packages.map((item, index) => (
          <Rise
            key={item.id}
            delay={index * 0.08}
            className="flex flex-col overflow-hidden rounded-3xl border border-primary/15 bg-card shadow-sm"
          >
            <div className="relative aspect-[16/10]">
              <Image
                src={item.image}
                alt={t(item.name)}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-xl font-bold text-primary">
                {t(item.name)}
              </h3>
              <dl className="mt-3 flex-1 divide-y divide-primary/10">
                {item.rows.map((row) => (
                  <div
                    key={row.label.en}
                    className="flex justify-between gap-4 py-2.5"
                  >
                    <dt className="text-muted-foreground">{t(row.label)}</dt>
                    <dd className="text-end font-semibold">{t(row.value)}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 grid gap-2">
                <WhatsAppLink
                  label={{ ar: "اسأل عن السعر", en: "Ask for the price" }}
                  message={{
                    ar: `السلام عليكم، أرغب في معرفة سعر ${item.name.ar}`,
                    en: `Hello, I would like the price of the ${item.name.en}`,
                  }}
                />
                <Link href={item.href} className={outlineButton}>
                  {t({ ar: "تفاصيل", en: "Details:" })} {t(item.name)}
                </Link>
              </div>
            </div>
          </Rise>
        ))}
      </div>
      {!except && (
        <ul className="mt-6 grid gap-x-8 gap-y-2 md:grid-cols-3">
          {NOTES.map((note) => (
            <li key={note.en} className="flex gap-2 text-sm leading-7">
              <Check className="mt-1.5 size-4 shrink-0 text-primary" />
              {t(note)}
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

const DESTINATIONS = [
  {
    href: "/vip",
    image: "/photos/makkah.jpg",
    position: "object-[50%_88%]",
    name: { ar: "مكة المكرمة", en: "Makkah" },
    text: {
      ar: "وجهة كل باقاتنا، مع السكن أو بمقعد الباص فقط.",
      en: "The destination of every package, with a hotel or just a bus seat.",
    },
    alt: {
      ar: "الكعبة المشرفة والمعتمرون في صحن المطاف وبرج الساعة",
      en: "The Kaaba, pilgrims in the mataf and the clock tower",
    },
  },
  {
    href: "/economic",
    image: "/photos/madinah.jpg",
    position: "object-center",
    name: { ar: "المدينة المنورة", en: "Madinah" },
    text: {
      ar: "زيارة تضيفها للباقة الاقتصادية بـ10 ريالات للمقعد.",
      en: "A visit you can add to the economy package for 10 SAR per seat.",
    },
    alt: {
      ar: "القبة الخضراء ومآذن المسجد النبوي وقت الغروب",
      en: "The green dome and minarets of the Prophet's Mosque at sunset",
    },
  },
];

export function Destinations() {
  const { t } = useSitePreferences();
  return (
    <Section title={{ ar: "إلى أين نأخذك؟", en: "Where we take you" }}>
      <div className="grid gap-5 md:grid-cols-2">
        {DESTINATIONS.map((item, index) => (
          <Rise key={item.href} delay={index * 0.08}>
            <Link
              href={item.href}
              className="group block overflow-hidden rounded-3xl border border-primary/15 bg-card shadow-sm"
            >
              <span className="relative block aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={t(item.alt)}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className={`object-cover transition-transform duration-700 group-hover:scale-105 ${item.position}`}
                />
              </span>
              <span className="block p-5">
                <span className="block font-serif text-3xl font-bold leading-normal text-primary">
                  {t(item.name)}
                </span>
                <span className="mt-1 block leading-7 text-muted-foreground">
                  {t(item.text)}
                </span>
              </span>
            </Link>
          </Rise>
        ))}
      </div>
    </Section>
  );
}

function HotelCards({ hotels }: { hotels: Hotel[] }) {
  const { t } = useSitePreferences();
  return (
    <div
      className={`grid gap-6 md:grid-cols-2 ${hotels.length === 3 ? "lg:grid-cols-3" : ""}`}
    >
      {hotels.map((hotel, index) => (
        <Rise
          key={hotel.id}
          delay={index * 0.08}
          className="rounded-3xl border border-primary/15 bg-card p-3 shadow-sm"
        >
          <Gallery media={hotel.media} name={t(hotel.name)} />
          <div className="p-3 pt-4">
            <h3 className="text-xl font-bold text-primary">
              {t(hotel.name)}
            </h3>
            <p className="mt-1 leading-7 text-muted-foreground">
              {t(hotel.text)}
            </p>
          </div>
        </Rise>
      ))}
    </div>
  );
}

export function Hotels({ tier }: { tier?: Hotel["tier"] }) {
  const { t } = useSitePreferences();
  const [selected, setSelected] = useState<Hotel["tier"]>(tier ?? "vip");
  const tabs = [
    { id: "vip" as const, name: { ar: "فنادق باقة VIP", en: "VIP hotels" } },
    {
      id: "economic" as const,
      name: { ar: "فنادق 3 نجوم", en: "3-star hotels" },
    },
  ];
  return (
    <Section
      id="hotels"
      title={{ ar: "الفنادق التي نحجز فيها بمكة", en: "Our hotels in Makkah" }}
      text={{
        ar: "شاهد الغرف والمداخل قبل أن تحجز. الفندق النهائي حسب التوفر وقت التأكيد.",
        en: "See the rooms and entrances before you book. The final hotel depends on availability at confirmation.",
      }}
    >
      {!tier && (
        <div className="mb-6 inline-flex rounded-full border border-primary/20 bg-card p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={selected === tab.id}
              onClick={() => setSelected(tab.id)}
              className={`min-h-11 rounded-full px-5 font-bold ${
                selected === tab.id
                  ? "bg-primary text-primary-foreground"
                  : "text-primary"
              }`}
            >
              {t(tab.name)}
            </button>
          ))}
        </div>
      )}
      {/* القسمين في الصفحة عشان جوجل يقرأ كل الفنادق */}
      {tabs
        .filter((tab) => !tier || tab.id === tier)
        .map((tab) => (
          <div key={tab.id} hidden={tab.id !== selected}>
            <HotelCards hotels={HOTELS.filter((h) => h.tier === tab.id)} />
          </div>
        ))}
    </Section>
  );
}

export function Buses({ only }: { only?: "vip" | "economic" }) {
  const { t } = useSitePreferences();
  const buses = BUSES.filter((bus) => !only || bus.id === only);
  return (
    <Section
      id="buses"
      title={
        only
          ? { ar: "الباص من الداخل", en: "Inside the bus" }
          : { ar: "الباصات من الداخل", en: "Inside our buses" }
      }
    >
      <div className={only ? "" : "grid gap-6 md:grid-cols-2"}>
        {buses.map((bus) => (
          <Rise
            key={bus.id}
            className={`rounded-3xl border border-primary/15 bg-card p-3 shadow-sm ${
              only ? "grid items-center gap-4 md:grid-cols-2 md:gap-8" : ""
            }`}
          >
            <Gallery media={bus.media} name={t(bus.name)} />
            <div className="p-3 pt-4">
              <h3 className="text-xl font-bold text-primary">
                {t(bus.name)}
              </h3>
              <p className="mt-1 text-lg leading-8 text-muted-foreground">
                {t(bus.text)}
              </p>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                {t({
                  ar: "لا يتوفر واي فاي ولا وجبات داخل الباص، فجهّز احتياجاتك قبل الانطلاق.",
                  en: "There is no Wi-Fi or food on board, so pack what you need.",
                })}
              </p>
            </div>
          </Rise>
        ))}
      </div>
    </Section>
  );
}

export function Included({
  yes,
  no,
}: {
  yes: { ar: string; en: string }[];
  no: { ar: string; en: string }[];
}) {
  const { t } = useSitePreferences();
  return (
    <Section title={{ ar: "ماذا تشمل الباقة؟", en: "What is included?" }}>
      <div className="grid gap-5 md:grid-cols-2">
        <ul className="space-y-3 rounded-3xl border border-primary/15 bg-card p-6">
          {yes.map((item) => (
            <li key={item.en} className="flex gap-3 leading-7">
              <Check className="mt-1 size-5 shrink-0 text-primary" />
              {t(item)}
            </li>
          ))}
        </ul>
        <div className="rounded-3xl border border-primary/15 p-6">
          <h3 className="font-bold">{t({ ar: "لا تشمل", en: "Not included" })}</h3>
          <ul className="mt-3 list-inside list-disc space-y-3 leading-7 text-muted-foreground">
            {no.map((item) => (
              <li key={item.en}>{t(item)}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

export function FAQ() {
  const { t } = useSitePreferences();
  return (
    <Section id="faq" title={{ ar: "أسئلة قبل الحجز", en: "Before you book" }}>
      <div className="grid items-start gap-3 md:grid-cols-2">
        {FAQS.map((item) => (
          <details
            key={item.q.en}
            className="group rounded-2xl border border-primary/15 bg-card"
          >
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-5 py-3 font-bold [&::-webkit-details-marker]:hidden">
              {t(item.q)}
              <ChevronDown className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
            </summary>
            <p className="px-5 pb-5 leading-8 text-muted-foreground">
              {t(item.a)}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}
