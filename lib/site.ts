export type Text = { ar: string; en: string };
export type Locale = keyof Text;
export type PackageId = "vip" | "economic" | "seat";
export type Media = { src: string; poster?: string };

export const SITE_URL = "https://alshimaa-omrah.com";
export const PHONE = "+966563591198";
export const PHONE_DISPLAY = "056 359 1198";

export const SOCIAL = {
  instagram: "https://www.instagram.com/qafila_alsyhmaa_likedemati_mut",
  tiktok: "https://www.tiktok.com/@alshimaa_makah",
  facebook: "https://www.facebook.com/share/1BgfTwUvr2/",
};

export const whatsapp = (message: string) =>
  `https://wa.me/${PHONE.slice(1)}?text=${encodeURIComponent(message)}`;

export const GREETING: Text = {
  ar: "السلام عليكم، أرغب في الاستفسار عن رحلات العمرة",
  en: "Hello, I would like to ask about your Umrah trips",
};

export type Hotel = {
  id: string;
  name: Text;
  tier: "vip" | "economic";
  text: Text;
  media: Media[];
};

export const HOTELS: Hotel[] = [
  {
    id: "voco",
    tier: "vip",
    name: { ar: "فندق فوكو مكة", en: "voco Makkah" },
    text: {
      ar: "مطاعم وبوفيه ومقاهي ومواقف سيارات، مع نقل مجاني على مدار 24 ساعة.",
      en: "Restaurants, buffet, cafes and parking, with a free 24-hour shuttle.",
    },
    media: [
      { src: "/voco/voco-gate.jpeg" },
      { src: "/voco/room4.jpeg" },
      { src: "/voco/reception-voco.jpeg" },
      { src: "/voco/room3.jpeg" },
      { src: "/voco/room2.jpeg" },
      { src: "/voco/i-love-voco.jpeg" },
      { src: "/voco/voco-video.mp4", poster: "/posters/voco.jpg" },
    ],
  },
  {
    id: "millennium",
    tier: "vip",
    name: { ar: "فندق إم مكة من ميلينيوم", en: "M Hotel Makkah by Millennium" },
    text: {
      ar: "غرف حديثة ومرافق متكاملة لإقامة هادئة بين الصلوات.",
      en: "Modern rooms and full facilities for a quiet stay between prayers.",
    },
    media: [
      { src: "/melemum/melemum-gate2.jpeg" },
      { src: "/melemum/melemum-room.jpeg" },
      { src: "/melemum/melemum-room2.jpeg" },
      { src: "/melemum/melemum-room4.jpeg" },
      { src: "/melemum/melemum-gate.jpeg" },
      { src: "/melemum/video.mp4", poster: "/posters/millennium.jpg" },
    ],
  },
  {
    id: "holiday-inn",
    tier: "vip",
    name: { ar: "فندق هوليداي إن", en: "Holiday Inn" },
    text: {
      ar: "في حي العزيزية الشمالية، فيه مسبح وبوفيه مفتوح.",
      en: "In North Al-Aziziyah, with a swimming pool and an open buffet.",
    },
    media: [
      { src: "/holiday-in/shuttle.jpeg" },
      { src: "/holiday-in/photo4.jpeg" },
      { src: "/holiday-in/photo3.jpeg" },
      { src: "/holiday-in/entrance.jpeg" },
      { src: "/holiday-in/photo6.jpeg" },
      { src: "/holiday-in/photo1.jpeg" },
      { src: "/holiday-in/photo2.jpeg" },
      { src: "/holiday-in/video1.mp4", poster: "/posters/holiday.jpg" },
    ],
  },
  {
    id: "park-royal",
    tier: "economic",
    name: { ar: "فندق بارك رويال", en: "Park Royal Hotel" },
    text: {
      ar: "ثلاث نجوم، غرف واسعة بعدة أسرّة تناسب العائلة والمجموعة.",
      en: "Three stars, with roomy multi-bed rooms for families and groups.",
    },
    media: [
      { src: "/park-royal/room4.jpeg" },
      { src: "/park-royal/gate.jpeg" },
      { src: "/park-royal/room3.jpeg" },
      { src: "/park-royal/room1.jpeg" },
      { src: "/park-royal/room2.jpeg" },
      { src: "/park-royal/room5.jpeg" },
      { src: "/park-royal/room6.jpeg" },
      { src: "/park-royal/bathroom.jpeg" },
      { src: "/park-royal/video.mp4", poster: "/posters/park-royal.jpg" },
    ],
  },
  {
    id: "rezk",
    tier: "economic",
    name: { ar: "فندق قصر رزق", en: "Qasr Rezk Hotel" },
    text: {
      ar: "ثلاث نجوم، غرف مجهزة وسعر مناسب للميزانية.",
      en: "Three stars, with equipped rooms at a budget-friendly price.",
    },
    media: [
      { src: "/rezk/gate2.jpeg" },
      { src: "/rezk/room3.jpeg" },
      { src: "/rezk/room2.jpeg" },
      { src: "/rezk/room1.jpeg" },
      { src: "/rezk/room4.jpeg" },
      { src: "/rezk/gate.jpeg" },
    ],
  },
];

// باص VIP فيه 3 مقاعد في الصف (2 + 1)، والسياحي فيه 4 (2 + 2).
// أي صورة جديدة تتحط حسب عدد المقاعد الظاهر في الصف.
export const BUSES: {
  id: "vip" | "economic";
  name: Text;
  text: Text;
  media: Media[];
}[] = [
  {
    id: "vip",
    name: { ar: "باص VIP", en: "VIP bus" },
    text: {
      ar: "30 مقعدًا فقط، 3 مقاعد في الصف ومساحة أوسع للقدمين.",
      en: "Only 30 seats, three per row, with more legroom.",
    },
    media: [
      { src: "/vip-buses/bus7.jpeg" },
      { src: "/vip-buses/bus4.jpeg" },
      { src: "/vip-buses/bus6.jpeg" },
      { src: "/vip-buses/video1.mp4", poster: "/posters/vip-bus.jpg" },
    ],
  },
  {
    id: "economic",
    name: { ar: "الباص السياحي", en: "Tourist bus" },
    text: {
      ar: "49 مقعدًا، 4 مقاعد في الصف، حديث ومكيف.",
      en: "49 seats, four per row, modern and air-conditioned.",
    },
    media: [
      { src: "/buses/bus3.jpeg" },
      { src: "/buses/bus4.jpeg" },
      { src: "/buses/bus2.jpeg" },
      { src: "/vip-buses/bus5.jpeg" },
      { src: "/vip-buses/bus1.jpeg" },
      { src: "/vip-buses/bus3.jpeg" },
      { src: "/buses/1eb65052-d397-4f15-afa8-fefb428b7037.jpg" },
      { src: "/vip-buses/video2.mp4", poster: "/posters/tourist-bus.jpg" },
    ],
  },
];

export const PACKAGES: {
  id: PackageId;
  href: string;
  name: Text;
  image: string;
  rows: { label: Text; value: Text }[];
}[] = [
  {
    id: "vip",
    href: "/vip",
    name: { ar: "باقة VIP", en: "VIP package" },
    image: "/vip-buses/bus7.jpeg",
    rows: [
      {
        label: { ar: "الانطلاق", en: "Departure" },
        value: { ar: "كل اثنين وخميس", en: "Every Monday and Thursday" },
      },
      {
        label: { ar: "الوجهة", en: "Destination" },
        value: { ar: "مكة المكرمة", en: "Makkah" },
      },
      {
        label: { ar: "الباص", en: "Bus" },
        value: { ar: "30 مقعدًا، VIP", en: "VIP, 30 seats" },
      },
      {
        label: { ar: "السكن", en: "Hotel" },
        value: { ar: "فندق 4 أو 5 نجوم", en: "4 or 5-star hotel" },
      },
      {
        label: { ar: "المدة", en: "Duration" },
        value: { ar: "3 أيام", en: "3 days" },
      },
    ],
  },
  {
    id: "economic",
    href: "/economic",
    name: { ar: "الباقة الاقتصادية", en: "Economy package" },
    image: "/buses/bus3.jpeg",
    rows: [
      {
        label: { ar: "الانطلاق", en: "Departure" },
        value: { ar: "يوميًا", en: "Daily" },
      },
      {
        label: { ar: "الوجهة", en: "Destination" },
        value: { ar: "مكة، والمدينة إضافة", en: "Makkah, Madinah optional" },
      },
      {
        label: { ar: "الباص", en: "Bus" },
        value: { ar: "49 مقعدًا، سياحي", en: "Tourist, 49 seats" },
      },
      {
        label: { ar: "السكن", en: "Hotel" },
        value: { ar: "فندق 3 نجوم", en: "3-star hotel" },
      },
      {
        label: { ar: "المدة", en: "Duration" },
        value: { ar: "3 أو 4 أو 5 أيام", en: "3, 4 or 5 days" },
      },
    ],
  },
  {
    id: "seat",
    href: "/buses",
    name: { ar: "مقعد باص فقط", en: "Bus seat only" },
    image: "/buses/bus2.jpeg",
    rows: [
      {
        label: { ar: "الانطلاق", en: "Departure" },
        value: { ar: "حسب الرحلة", en: "Depends on the trip" },
      },
      {
        label: { ar: "الوجهة", en: "Destination" },
        value: { ar: "مكة والمدينة", en: "Makkah and Madinah" },
      },
      {
        label: { ar: "الباص", en: "Bus" },
        value: { ar: "سياحي أو VIP", en: "Tourist or VIP" },
      },
      {
        label: { ar: "السكن", en: "Hotel" },
        value: { ar: "بدون سكن", en: "Not included" },
      },
      {
        label: { ar: "الاتجاه", en: "Direction" },
        value: { ar: "ذهاب وعودة أو اتجاه واحد", en: "Round trip or one way" },
      },
    ],
  },
];

export const NOTES: Text[] = [
  {
    ar: "باقات VIP والاقتصادية تشمل الذهاب والعودة.",
    en: "VIP and economy packages include the round trip.",
  },
  { ar: "الباقات لا تشمل الوجبات.", en: "Packages do not include meals." },
  {
    ar: "زيارة المدينة تضاف للباقة الاقتصادية بـ10 ريالات للمقعد، وتُدفع للسائق.",
    en: "Madinah can be added to the economy package for 10 SAR per seat, paid to the driver.",
  },
];

export const FAQS: { q: Text; a: Text }[] = [
  {
    q: {
      ar: "من أين تنطلق رحلات قافلة الشيماء؟",
      en: "Where do the trips depart from?",
    },
    a: {
      ar: "من الرياض إلى مكة المكرمة. نرسل لك موقع التجمع وموعد التحرك عند تأكيد الحجز.",
      en: "From Riyadh to Makkah. We send the meeting point and departure time when your booking is confirmed.",
    },
  },
  {
    q: {
      ar: "ما الفرق بين الباقة الاقتصادية وباقة VIP؟",
      en: "What is the difference between economy and VIP?",
    },
    a: {
      ar: "الاقتصادية بباص سياحي 49 مقعدًا وفندق 3 نجوم. وVIP بباص 30 مقعدًا بمساحة أوسع وفندق 4 أو 5 نجوم، وتنطلق كل اثنين وخميس.",
      en: "Economy uses a 49-seat tourist bus and a 3-star hotel. VIP uses a roomier 30-seat bus and a 4 or 5-star hotel, and departs every Monday and Thursday.",
    },
  },
  {
    q: {
      ar: "هل يمكن حجز مقعد في الباص بدون سكن؟",
      en: "Can I book a bus seat without a hotel?",
    },
    a: {
      ar: "نعم، ذهابًا وعودة أو في اتجاه واحد، وهو مناسب لمن لديه سكن في مكة أو المدينة.",
      en: "Yes, round trip or one way. It suits anyone who already has a place to stay in Makkah or Madinah.",
    },
  },
  {
    q: {
      ar: "هل توجد غرف خاصة للعائلات؟",
      en: "Are there private rooms for families?",
    },
    a: {
      ar: "نعم، نوفر غرفًا خاصة للعائلات حسب التوفر، وغرفًا مشتركة للأفراد.",
      en: "Yes, private family rooms subject to availability, and shared rooms for individuals.",
    },
  },
  {
    q: { ar: "كم مدة برامج العمرة؟", en: "How long are the programs?" },
    a: {
      ar: "باقة VIP مدتها 3 أيام، والاقتصادية 3 أو 4 أو 5 أيام، ويمكن تنسيق مدة أخرى حسب الطلب.",
      en: "VIP is 3 days. Economy is 3, 4 or 5 days, and other durations can be arranged on request.",
    },
  },
  {
    q: { ar: "كيف أحجز وكيف أعرف السعر؟", en: "How do I book and get a price?" },
    a: {
      ar: "املأ نموذج الحجز أو راسلنا على واتساب. السعر حسب الباقة والفندق والتاريخ وعدد الأفراد، ونرسله لك قبل التأكيد.",
      en: "Fill in the booking form or message us on WhatsApp. The price depends on the package, hotel, date and number of people, and we send it before you confirm.",
    },
  },
];
