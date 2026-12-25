"use client";

import { useSitePreferences } from "@/components/site-preferences";
import { HeroImage, outlineButton, primaryButton, WhatsAppLink } from "./ui";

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
    <section id="hero" className="relative isolate overflow-hidden">
      <div className="islamic-pattern absolute inset-0 -z-10 opacity-40" />
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-8 md:grid-cols-[1.1fr_.9fr] lg:gap-14 lg:px-8 lg:py-12">
        <div>
          <p
            aria-hidden
            className="font-serif text-6xl leading-none text-primary sm:text-8xl"
          >
            مكة
          </p>
          <h1 className="mt-4 text-3xl font-bold leading-snug sm:text-5xl sm:leading-snug">
            {t({
              ar: "عمرتك من الرياض تبدأ براحة وطمأنينة",
              en: "Your Umrah from Riyadh begins with comfort",
            })}
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-8 text-muted-foreground">
            {t({
              ar: "قافلة الشيماء ترتب لك الباص والفندق في مكة. شاهد صور الباصات والغرف، واختر ما يناسبك.",
              en: "Al-Shaimaa arranges your bus and your hotel in Makkah. See the buses and the rooms, then choose.",
            })}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#booking" className={primaryButton}>
              {t({ ar: "احجز رحلتك", en: "Book your trip" })}
            </a>
            <WhatsAppLink
              label={{ ar: "اسأل على واتساب", en: "Ask on WhatsApp" }}
              className={outlineButton}
            />
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-8 border-card shadow-xl md:aspect-[4/5]">
          <HeroImage
            src="/haram.jpg"
            alt={t({
              ar: "الكعبة المشرفة في المسجد الحرام وقت الغروب",
              en: "The Kaaba in the Grand Mosque at sunset",
            })}
          />
        </div>
      </div>
      <dl className="mx-auto mb-8 grid max-w-6xl grid-cols-2 gap-y-5 border-y border-primary/20 px-5 py-5 md:grid-cols-4 lg:px-8">
        {facts.map((fact) => (
          <div key={fact.label.en} className="flex flex-col-reverse">
            <dt className="text-sm text-muted-foreground">{t(fact.label)}</dt>
            <dd className="text-lg font-bold text-primary md:text-xl">
              {t(fact.value)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
