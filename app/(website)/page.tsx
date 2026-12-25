import Booking from "@/components/site/Booking";
import Hero from "@/components/site/Hero";
import { Buses, Destinations, FAQ, Hotels, Packages } from "@/components/site/sections";
import { JsonLd, pageMetadata } from "@/lib/seo";
import { FAQS } from "@/lib/site";

export const metadata = pageMetadata(
  "/",
  "قافلة الشيماء | عمرة من الرياض بباص VIP وفنادق مكة",
  "احجز عمرتك من الرياض مع قافلة الشيماء: باقة VIP كل اثنين وخميس بفنادق 4 و5 نجوم، باقة اقتصادية يوميًا، أو مقعد باص بدون سكن. شاهد صور الباصات والغرف قبل الحجز.",
);

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((item) => ({
            "@type": "Question",
            name: item.q.ar,
            acceptedAnswer: { "@type": "Answer", text: item.a.ar },
          })),
        }}
      />
      <Hero />
      <Packages />
      <Destinations />
      <Hotels />
      <Buses />
      <Booking />
      <FAQ />
    </>
  );
}
