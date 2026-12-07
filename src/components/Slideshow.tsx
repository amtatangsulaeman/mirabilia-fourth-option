"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { photoSrc } from "./ui";

/** Swipeable photo slideshow: scroll-snap track with prev/next buttons and dots. */
export default function Slideshow({ label, photos, showLabel = true }: { label: string; showLabel?: boolean; photos: [src: string, alt: string][] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = (i + photos.length) % photos.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = track.current;
    if (el) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <figure aria-roledescription="carousel" aria-label={`${label} photos`}>
      <div className="group relative overflow-hidden rounded-[2.5rem]">
        <div
          ref={track}
          onScroll={onScroll}
          className="flex aspect-[4/3] snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {photos.map(([src, alt], i) => (
            <div key={src} className="relative h-full w-full shrink-0 snap-center" aria-roledescription="slide" aria-label={`${i + 1} of ${photos.length}`}>
              <Image src={photoSrc(src)} alt={alt} fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" />
            </div>
          ))}
        </div>

        {showLabel && <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-ink">{label}</span>}

        {[
          ["Previous photo", -1, "left-3", "M15 6l-6 6 6 6"],
          ["Next photo", 1, "right-3", "M9 6l6 6-6 6"],
        ].map(([name, step, pos, d]) => (
          <button
            key={name as string}
            type="button"
            aria-label={`${name} (${label})`}
            onClick={() => go(index + (step as number))}
            className={`absolute top-1/2 ${pos} flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-plum shadow press transition hover:bg-white focus-visible:outline-2 focus-visible:outline-plum`}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d={d as string} />
            </svg>
          </button>
        ))}

        <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
          {photos.map(([src], i) => (
            <button
              key={src}
              type="button"
              aria-label={`Show photo ${i + 1} of ${photos.length}`}
              aria-current={i === index}
              onClick={() => go(i)}
              className={`h-2.5 rounded-full transition-all ${i === index ? "w-7 bg-white" : "w-2.5 bg-white/60 hover:bg-white/90"}`}
            />
          ))}
        </div>
      </div>
    </figure>
  );
}
