import { EconomicPage } from "@/components/site/pages";
import { Breadcrumb, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/economic",
  "عمرة اقتصادية من الرياض مع سكن 3 نجوم | قافلة الشيماء",
  "باص سياحي مكيف وسكن في فندق بارك رويال أو قصر رزق بمكة، من 3 إلى 5 أيام مع إمكانية زيارة المدينة. اسأل عن السعر على واتساب.",
);

export default function Page() {
  return (
    <>
      <Breadcrumb path="/economic" name="الباقة الاقتصادية" />
      <EconomicPage />
    </>
  );
}
