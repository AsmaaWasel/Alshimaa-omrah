"use client";

import { Clock, MapPin } from "lucide-react";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { GREETING, PHONE, PHONE_DISPLAY, whatsapp } from "@/lib/site";
import { useSitePreferences } from "@/components/site-preferences";
import Booking from "./Booking";
import { SocialLinks } from "./Footer";
import { Buses, Hotels, Included, Packages } from "./sections";
import {
  CallLink,
  PageHeader,
  darkButton,
  goldButton,
  Rise,
  Section,
  WhatsAppLink,
} from "./ui";

function BookButton() {
  const { t } = useSitePreferences();
  return (
    <a href="#booking" className={goldButton}>
      {t({ ar: "احجز الآن", en: "Book now" })}
    </a>
  );
}

export function VipPage() {
  return (
    <>
      <PageHeader
        title={{ ar: "عمرة VIP من الرياض إلى مكة", en: "VIP Umrah from Riyadh" }}
        text={{
          ar: "ثلاثة أيام بباص فيه 30 مقعدًا فقط وفندق 4 أو 5 نجوم في مكة. الانطلاق كل اثنين وخميس.",
          en: "Three days with a 30-seat bus and a 4 or 5-star hotel in Makkah. Departs every Monday and Thursday.",
        }}
        image="/vip-buses/bus7.jpeg"
        imageAlt={{ ar: "مقاعد باص VIP", en: "VIP bus seats" }}
      >
        <BookButton />
        <CallLink className={darkButton} />
      </PageHeader>
      <Hotels tier="vip" />
      <Buses only="vip" />
      <Included
        yes={[
          { ar: "باص VIP ذهابًا وعودة", en: "VIP bus, round trip" },
          { ar: "السكن في فندق 4 أو 5 نجوم", en: "A 4 or 5-star hotel" },
          {
            ar: "غرف خاصة للعائلات ومشتركة للأفراد",
            en: "Private rooms for families, shared for individuals",
          },
          { ar: "متابعة طوال الرحلة", en: "Support throughout the trip" },
        ]}
        no={[
          { ar: "الوجبات", en: "Meals" },
          {
            ar: "زيارة المدينة، وهي متاحة مع الباقة الاقتصادية",
            en: "Madinah, which is available with the economy package",
          },
        ]}
      />
      <Booking initial="vip" />
      <Packages except="vip" />
    </>
  );
}

export function EconomicPage() {
  return (
    <>
      <PageHeader
        title={{
          ar: "عمرة اقتصادية من الرياض مع السكن",
          en: "Economy Umrah from Riyadh with hotel",
        }}
        text={{
          ar: "باص سياحي مكيف وفندق 3 نجوم في مكة، من 3 إلى 5 أيام، مع إمكانية إضافة المدينة. الانطلاق يوميًا.",
          en: "An air-conditioned bus and a 3-star hotel in Makkah for 3 to 5 days, with Madinah as an option. Departs daily.",
        }}
        image="/park-royal/room4.jpeg"
        imageAlt={{ ar: "غرفة في فندق بارك رويال", en: "Room at Park Royal" }}
      >
        <BookButton />
        <CallLink className={darkButton} />
      </PageHeader>
      <Hotels tier="economic" />
      <Buses only="economic" />
      <Included
        yes={[
          { ar: "باص سياحي ذهابًا وعودة", en: "Tourist bus, round trip" },
          { ar: "السكن في فندق 3 نجوم", en: "A 3-star hotel" },
          {
            ar: "تنظيم الرحلة والتنسيق خلالها",
            en: "Trip organisation and coordination",
          },
        ]}
        no={[
          { ar: "الوجبات والمصاريف الشخصية", en: "Meals and personal expenses" },
          {
            ar: "زيارة المدينة، وتضاف بـ10 ريالات للمقعد تُدفع للسائق",
            en: "Madinah, which can be added for 10 SAR per seat, paid to the driver",
          },
        ]}
      />
      <Booking initial="economic" />
      <Packages except="economic" />
    </>
  );
}

export function BusesPage() {
  const { t } = useSitePreferences();
  const suits = [
    {
      ar: "لديك سكن أو أقارب في مكة أو المدينة",
      en: "You have a place or relatives in Makkah or Madinah",
    },
    { ar: "تفضل حجز فندقك بنفسك", en: "You prefer to book your own hotel" },
    { ar: "تحتاج اتجاهًا واحدًا فقط", en: "You only need one direction" },
  ];
  return (
    <>
      <PageHeader
        title={{
          ar: "حجز باص من الرياض إلى مكة",
          en: "Riyadh to Makkah bus booking",
        }}
        text={{
          ar: "احجز مقعدك بدون سكن، ذهابًا وعودة أو في اتجاه واحد، في باص سياحي أو باص VIP.",
          en: "Book a seat without a hotel, round trip or one way, on a tourist or a VIP bus.",
        }}
        image="/buses/bus3.jpeg"
        imageAlt={{ ar: "مقاعد الباص السياحي", en: "Tourist bus seats" }}
      >
        <BookButton />
        <CallLink className={darkButton} />
      </PageHeader>
      <Buses />
      <Section
        title={{ ar: "متى يناسبك حجز الباص فقط؟", en: "Who is it for?" }}
      >
        <ul className="grid gap-3 md:grid-cols-3">
          {suits.map((item) => (
            <li
              key={item.en}
              className="rounded-2xl border border-primary/15 bg-card p-5 font-semibold leading-7"
            >
              {t(item)}
            </li>
          ))}
        </ul>
      </Section>
      <Booking initial="seat" />
      <Packages except="seat" />
    </>
  );
}

export function ContactPage() {
  const { t } = useSitePreferences();
  const card =
    "flex items-center gap-4 rounded-3xl border border-primary/15 bg-card p-5 shadow-sm";
  return (
    <>
      <PageHeader
        title={{
          ar: "تواصل مع قافلة الشيماء",
          en: "Contact Al-Shaimaa Convoy",
        }}
        text={{
          ar: "نساعدك في اختيار الباقة والفندق والموعد، ونرسل لك السعر على واتساب.",
          en: "We help you choose the package, hotel and date, and send the price on WhatsApp.",
        }}
        image="/voco/reception-voco.jpeg"
        imageAlt={{ ar: "استقبال فندق فوكو مكة", en: "voco Makkah reception" }}
      >
        <WhatsAppLink
          label={{ ar: "راسلنا على واتساب", en: "WhatsApp us" }}
          className={goldButton}
        />
        <CallLink className={darkButton} />
      </PageHeader>
      <Section title={{ ar: "بيانات التواصل", en: "Contact details" }}>
        <Rise className="grid gap-4 md:grid-cols-2">
          <a
            href={whatsapp(t(GREETING))}
            target="_blank"
            rel="noopener noreferrer"
            className={card}
          >
            <FaWhatsapp className="size-8 text-primary" />
            <span>
              <span className="block text-muted-foreground">
                {t({ ar: "واتساب", en: "WhatsApp" })}
              </span>
              <span dir="ltr" className="text-xl font-bold">
                {PHONE_DISPLAY}
              </span>
            </span>
          </a>
          <a href={`tel:${PHONE}`} className={card}>
            <FaPhoneAlt className="size-7 text-primary" />
            <span>
              <span className="block text-muted-foreground">
                {t({ ar: "اتصال", en: "Phone" })}
              </span>
              <span dir="ltr" className="text-xl font-bold">
                {PHONE_DISPLAY}
              </span>
            </span>
          </a>
          <p className={card}>
            <MapPin className="size-8 text-primary" />
            <span className="text-lg font-bold">
              {t({ ar: "الرياض، حي البطحاء", en: "Al-Batha, Riyadh" })}
            </span>
          </p>
          <p className={card}>
            <Clock className="size-8 text-primary" />
            <span className="text-lg font-bold">
              {t({ ar: "متاحون 24 ساعة", en: "Available 24 hours" })}
            </span>
          </p>
        </Rise>
        <div className="mt-6 text-primary">
          <SocialLinks />
        </div>
      </Section>
      <Booking />
    </>
  );
}
