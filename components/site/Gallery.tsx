"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import type { Media } from "@/lib/site";
import { useSitePreferences } from "@/components/site-preferences";

const THUMBS = 4;

export default function Gallery({
  media,
  name,
}: {
  media: Media[];
  name: string;
}) {
  const { t, locale } = useSitePreferences();
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<number | null>(null);

  useEffect(() => {
    if (current !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [current]);

  const step = (by: number) =>
    setCurrent((i) => (i === null ? i : (i + by + media.length) % media.length));

  const video = media.findIndex((item) => item.poster);
  const photos = media.map((_, i) => i).filter((i) => i !== video);
  // الفيديو دايمًا ظاهر في آخر الصور الصغيرة
  const thumbs =
    video < 0
      ? photos.slice(1, THUMBS + 1)
      : [...photos.slice(1, THUMBS), video];
  const hidden = media.length - 1 - thumbs.length;
  const label = (i: number) =>
    `${name}، ${media[i].poster ? t({ ar: "فيديو", en: "video" }) : `${t({ ar: "صورة", en: "photo" })} ${i + 1}`}`;

  const tile = (i: number, sizes: string, shape: string, more = 0) => (
    <button
      key={media[i].src}
      type="button"
      onClick={() => setCurrent(i)}
      aria-label={label(i)}
      className={`group relative block w-full overflow-hidden rounded-xl bg-muted ${shape}`}
    >
      <Image
        src={media[i].poster ?? media[i].src}
        alt={label(i)}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      {media[i].poster && (
        <span className="absolute inset-0 grid place-items-center bg-black/30">
          <span className="grid size-10 place-items-center rounded-full bg-white text-primary">
            <Play className="size-5 fill-current" />
          </span>
        </span>
      )}
      {more > 0 && (
        <span
          dir="ltr"
          className="absolute inset-0 grid place-items-center bg-black/50 text-lg font-bold text-white"
        >
          +{more}
        </span>
      )}
    </button>
  );

  // عدد الصور الباقية بيظهر على آخر صورة قبل الفيديو
  const moreAt = video < 0 ? thumbs.length - 1 : thumbs.length - 2;

  return (
    <>
      <div className="space-y-2">
        {tile(photos[0], "(max-width: 768px) 100vw, 560px", "aspect-[4/3]")}
        <div
          className="grid gap-2"
          style={{
            gridTemplateColumns: `repeat(${thumbs.length}, minmax(0, 1fr))`,
          }}
        >
          {thumbs.map((i, position) =>
            tile(i, "150px", "aspect-square", position === moreAt ? hidden : 0),
          )}
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label={name}
        onClose={() => setCurrent(null)}
        onKeyDown={(e) => {
          const forward = locale === "ar" ? "ArrowLeft" : "ArrowRight";
          if (e.key === "ArrowLeft" || e.key === "ArrowRight")
            step(e.key === forward ? 1 : -1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-black text-white"
      >
        {current !== null && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between p-4">
              <p className="font-bold">
                {name}{" "}
                <span dir="ltr" className="ms-2 text-sm text-white/70">
                  {current + 1} / {media.length}
                </span>
              </p>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                aria-label={t({ ar: "إغلاق", en: "Close" })}
                className="grid size-11 place-items-center rounded-full bg-white/15"
              >
                <X />
              </button>
            </div>
            <div className="relative min-h-0 flex-1">
              {media[current].poster ? (
                <video
                  key={media[current].src}
                  src={media[current].src}
                  poster={media[current].poster}
                  controls
                  autoPlay
                  playsInline
                  className="size-full object-contain"
                />
              ) : (
                <Image
                  key={media[current].src}
                  src={media[current].src}
                  alt={label(current)}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              )}
            </div>
            <div className="flex justify-center gap-4 p-4">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={t({ ar: "السابق", en: "Previous" })}
                className="grid size-12 place-items-center rounded-full bg-white/15"
              >
                <ChevronRight className="ltr:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={t({ ar: "التالي", en: "Next" })}
                className="grid size-12 place-items-center rounded-full bg-white/15"
              >
                <ChevronLeft className="ltr:rotate-180" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
