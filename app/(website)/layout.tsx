import Navbar from "@/components/navbar";
import FloatingButtons from "@/components/site/FloatingButtons";
import Footer from "@/components/site/Footer";
import { SitePreferences } from "@/components/site-preferences";
import { PHONE, SITE_URL, SOCIAL } from "@/lib/site";
import { JsonLd } from "@/lib/seo";

export default function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SitePreferences>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TravelAgency",
          "@id": `${SITE_URL}/#agency`,
          name: "قافلة الشيماء",
          alternateName: "قافلة الشيماء لخدمات المعتمرين والزوار",
          url: SITE_URL,
          logo: `${SITE_URL}/brand/logo-square.png`,
          image: `${SITE_URL}/og-image.jpg`,
          telephone: PHONE,
          address: {
            "@type": "PostalAddress",
            streetAddress: "حي البطحاء",
            addressLocality: "الرياض",
            addressCountry: "SA",
          },
          areaServed: ["الرياض", "مكة المكرمة", "المدينة المنورة"],
          sameAs: Object.values(SOCIAL),
        }}
      />
      <Navbar />
      <main>{children}</main>
      <Footer />
      <FloatingButtons />
    </SitePreferences>
  );
}
