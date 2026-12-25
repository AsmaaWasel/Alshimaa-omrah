import { ContactPage } from "@/components/site/pages";
import { Breadcrumb, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/contact",
  "رقم قافلة الشيماء للعمرة بالرياض | واتساب واتصال",
  "تواصل مع قافلة الشيماء في حي البطحاء بالرياض على 0563591198، واتساب واتصال على مدار 24 ساعة لحجز العمرة والاستفسار عن الأسعار.",
);

export default function Page() {
  return (
    <>
      <Breadcrumb path="/contact" name="تواصل معنا" />
      <ContactPage />
    </>
  );
}
