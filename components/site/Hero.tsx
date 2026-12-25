"use client";

import Image from "next/image";
import { useSitePreferences } from "@/components/site-preferences";
import { darkButton, goldButton, WhatsAppLink } from "./ui";

const facts = [
  {
    value: { ar: "يوميًا", en: "Daily" },
    label: { ar: "الباقة الاقتصادية", en: "Economy package" },
  },
  {
    value: { ar: "اثنين وخميس", en: "Mon and Thu" },
    label: { ar: "باقة VIP", en: "VIP package" },
  },
  {
    value: { ar: "3 إلى 5 نجوم", en: "3 to 5 stars" },
    label: { ar: "فنادق مكة", en: "Makkah hotels" },
  },
  {
    value: { ar: "24 ساعة", en: "24 hours" },
    label: { ar: "رد على واتساب", en: "WhatsApp replies" },
  },
];

export default function Hero() {
  const { t } = useSitePreferences();
  return (
    <section id="hero" className="relative z-10">
      <div className="relative isolate overflow-hidden bg-night text-[#fff8ec]">
        <div className="hero-photo relative h-[46svh] min-h-72 overflow-hidden md:absolute md:inset-y-0 md:end-0 md:-z-10 md:h-auto md:w-[56%]">
          <Image
            src="/photos/haram-arch.jpg"
            alt={t({
              ar: "الكعبة المشرفة من خلف قوس في المسجد الحرام وقت الغروب",
              en: "The Kaaba seen through an arch of the Grand Mosque at sunset",
            })}
            fill
            preload
            sizes="(max-width: 768px) 100vw, 60vw"
            className="slow-zoom object-cover object-[50%_42%]"
          />
        </div>
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="relative -mt-10 pb-20 md:mt-0 md:flex md:min-h-[34rem] md:w-1/2 md:flex-col md:justify-center md:py-20 lg:min-h-[38rem]">
            <h1 className="font-serif text-[2.6rem] font-bold leading-[1.45] sm:text-5xl sm:leading-[1.45] lg:text-6xl lg:leading-[1.45]">
              {t({
                ar: "عمرتك من الرياض تبدأ براحة وطمأنينة",
                en: "Your Umrah from Riyadh begins with comfort",
              })}
            </h1>
            <p className="mt-4 max-w-lg text-lg leading-8 text-[#f0dfc4]">
              {t({
                ar: "قافلة الشيماء ترتب لك الباص والفندق في مكة. شاهد صور الباصات والغرف، واختر ما يناسبك.",
                en: "Al-Shaimaa arranges your bus and your hotel in Makkah. See the buses and the rooms, then choose.",
              })}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#booking" className={goldButton}>
                {t({ ar: "احجز رحلتك", en: "Book your trip" })}
              </a>
              <WhatsAppLink
                label={{ ar: "اسأل على واتساب", en: "Ask on WhatsApp" }}
                className={darkButton}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="relative mx-auto -mt-10 max-w-6xl px-5 lg:px-8">
        <dl className="grid grid-cols-2 gap-x-4 gap-y-5 rounded-3xl bg-card p-5 shadow-lg md:grid-cols-4 md:p-7">
          {facts.map((fact) => (
            <div key={fact.label.en} className="flex flex-col-reverse">
              <dt className="text-sm text-muted-foreground">{t(fact.label)}</dt>
              <dd className="text-lg font-bold text-primary md:text-xl">
                {t(fact.value)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
