"use client";

import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { PACKAGES, whatsapp, type PackageId, type Text } from "@/lib/site";
import { useSitePreferences } from "@/components/site-preferences";
import { CallLink, primaryButton, Section } from "./ui";

const ROOMS: Text[] = [
  { ar: "غرفة خاصة للعائلة", en: "Private family room" },
  { ar: "غرفة خاصة للأفراد", en: "Private room" },
  { ar: "غرفة مشتركة للأفراد", en: "Shared room" },
];
const DIRECTIONS: Text[] = [
  { ar: "ذهاب وعودة", en: "Round trip" },
  { ar: "من الرياض إلى مكة فقط", en: "Riyadh to Makkah only" },
  { ar: "من مكة إلى الرياض فقط", en: "Makkah to Riyadh only" },
];
const DAYS = [3, 4, 5];

const field =
  "mt-1.5 min-h-12 w-full rounded-xl border border-primary/25 bg-background px-4 text-base text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";
const labelClass = "block font-semibold";

export default function Booking({ initial = "vip" }: { initial?: PackageId }) {
  const { t } = useSitePreferences();
  const [pkg, setPkg] = useState<PackageId>(initial);
  const [people, setPeople] = useState(2);
  const [days, setDays] = useState(DAYS[0]);
  const [option, setOption] = useState(0);
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");

  const selected = PACKAGES.find((item) => item.id === pkg)!;
  const options = pkg === "seat" ? DIRECTIONS : ROOMS;
  const optionLabel: Text =
    pkg === "seat"
      ? { ar: "الاتجاه", en: "Direction" }
      : { ar: "الغرفة", en: "Room" };
  const weekday = date ? new Date(`${date}T12:00:00`).getDay() : null;
  const wrongVipDay =
    pkg === "vip" && weekday !== null && weekday !== 1 && weekday !== 4;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines: [Text, string | number][] = [
      [{ ar: "الباقة", en: "Package" }, t(selected.name)],
      [{ ar: "عدد الأفراد", en: "People" }, people],
      [optionLabel, t(options[option])],
      ...(pkg === "economic"
        ? ([[{ ar: "عدد الأيام", en: "Days" }, days]] as [Text, number][])
        : []),
      [{ ar: "التاريخ", en: "Date" }, date],
      [{ ar: "الاسم", en: "Name" }, name.trim()],
      [{ ar: "ملاحظات", en: "Notes" }, notes.trim()],
    ];
    const message = [
      t({
        ar: "السلام عليكم، أرغب في حجز عمرة مع قافلة الشيماء",
        en: "Hello, I would like to book Umrah with Al-Shaimaa",
      }),
      ...lines
        .filter(([, value]) => value !== "")
        .map(([label, value]) => `${t(label)}: ${value}`),
    ].join("\n");
    window.open(whatsapp(message), "_blank", "noopener,noreferrer");
  };

  return (
    <Section
      id="booking"
      dark
      title={{ ar: "احجز رحلتك", en: "Book your trip" }}
      text={{
        ar: "حدد التفاصيل ونجهز لك رسالة واتساب. نرد عليك بالسعر والمقاعد المتاحة، بدون دفع مسبق.",
        en: "Pick your details and we prepare a WhatsApp message. We reply with the price and available seats. No payment up front.",
      }}
    >
      <form
        onSubmit={submit}
        className="rounded-3xl border border-primary/20 bg-card p-5 shadow-sm md:p-8"
      >
        <fieldset>
          <legend className="font-semibold">
            {t({ ar: "الباقة", en: "Package" })}
          </legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            {PACKAGES.map((item) => (
              <label
                key={item.id}
                className="flex min-h-12 cursor-pointer items-center justify-center rounded-xl border border-primary/25 px-3 font-bold text-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-2 has-focus-visible:ring-primary/40"
              >
                <input
                  type="radio"
                  name="package"
                  className="sr-only"
                  checked={pkg === item.id}
                  onChange={() => {
                    setPkg(item.id);
                    setOption(0);
                  }}
                />
                {t(item.name)}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <label className={labelClass}>
            {t({ ar: "عدد الأفراد", en: "People" })}
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={49}
              required
              value={people || ""}
              onChange={(e) => setPeople(Number(e.target.value))}
              className={field}
            />
          </label>
          <label className={labelClass}>
            {t({ ar: "تاريخ السفر", en: "Travel date" })}
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={field}
            />
            {wrongVipDay && (
              <span role="status" className="mt-1.5 block text-sm text-primary">
                {t({
                  ar: "رحلات VIP تنطلق الاثنين والخميس فقط.",
                  en: "VIP trips depart on Mondays and Thursdays only.",
                })}
              </span>
            )}
          </label>
          <label className={labelClass}>
            {t(optionLabel)}
            <select
              value={option}
              onChange={(e) => setOption(Number(e.target.value))}
              className={field}
            >
              {options.map((item, i) => (
                <option key={item.en} value={i}>
                  {t(item)}
                </option>
              ))}
            </select>
          </label>
          {pkg === "economic" && (
            <label className={labelClass}>
              {t({ ar: "عدد الأيام", en: "Days" })}
              <select
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className={field}
              >
                {DAYS.map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
          )}
          <label className={labelClass}>
            {t({ ar: "الاسم (اختياري)", en: "Name (optional)" })}
            <input
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={field}
            />
          </label>
          <label className={`${labelClass} sm:col-span-2`}>
            {t({ ar: "ملاحظات (اختياري)", en: "Notes (optional)" })}
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className={`${field} py-3`}
            />
          </label>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button type="submit" className={`${primaryButton} grow sm:grow-0`}>
            <FaWhatsapp className="size-5" />
            {t({ ar: "أرسل الطلب على واتساب", en: "Send on WhatsApp" })}
          </button>
          <CallLink />
        </div>
      </form>
    </Section>
  );
}
