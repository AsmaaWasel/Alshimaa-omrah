import { VipPage } from "@/components/site/pages";
import { Breadcrumb, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/vip",
  "عمرة VIP من الرياض مع فندق فوكو أو ميلينيوم | قافلة الشيماء",
  "ثلاثة أيام في مكة بباص VIP من 30 مقعدًا وفندق 4 أو 5 نجوم مثل فوكو وميلينيوم وهوليداي إن. الانطلاق من الرياض كل اثنين وخميس.",
);

export default function Page() {
  return (
    <>
      <Breadcrumb path="/vip" name="باقة VIP" />
      <VipPage />
    </>
  );
}
