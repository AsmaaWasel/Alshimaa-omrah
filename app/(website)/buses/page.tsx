import { BusesPage } from "@/components/site/pages";
import { Breadcrumb, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/buses",
  "حجز باص من الرياض إلى مكة بدون سكن | قافلة الشيماء",
  "احجز مقعد باص من الرياض إلى مكة ذهابًا وعودة أو اتجاهًا واحدًا بدون سكن، في باص سياحي أو باص VIP. شاهد صور المقاعد واحجز على واتساب.",
);

export default function Page() {
  return (
    <>
      <Breadcrumb path="/buses" name="الباصات" />
      <BusesPage />
    </>
  );
}
