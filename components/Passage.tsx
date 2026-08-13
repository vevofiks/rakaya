"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { chapters } from "@/lib/site";

export default function Passage() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          pinned:
            "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          stacked: "(max-width: 767px), (prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { pinned } = ctx.conditions as Record<string, boolean>;

          if (!pinned) {
            gsap.set(".ch-panel", { opacity: 1, clearProps: "all" });
            return;
          }

          const panels = gsap.utils.toArray<HTMLElement>(".ch-panel");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: () => "+=" + panels.length * 90 + "%",
              pin: true,
              scrub: 0.7,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          panels.forEach((panel, i) => {
            if (i === 0) return;
            tl.fromTo(
              panel,
              { clipPath: "inset(100% 0 0 0)", opacity: 1 },
              { clipPath: "inset(0% 0 0 0)", duration: 1, ease: "power2.inOut" },
              i,
            ).fromTo(
              panel.querySelector(".ch-media"),
              { scale: 1.18 },
              { scale: 1, duration: 1, ease: "power2.out" },
              i,
            );
          });

          panels.forEach((_, i) => {
            tl.to(
              `.ch-mark-${i}`,
              { color: "#ecf1e8", duration: 0.3 },
              Math.max(i - 0.2, 0),
            );
            if (i > 0) {
              tl.to(
                `.ch-mark-${i - 1}`,
                { color: "rgba(143,184,166,0.45)", duration: 0.3 },
                Math.max(i - 0.2, 0),
              );
            }
          });
        },
      );
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="passage"
      className="relative bg-abyss md:h-svh md:overflow-hidden"
      aria-labelledby="passage-heading"
    >
      <div className="relative z-20 mx-auto w-full max-w-350 px-5 pt-24 sm:px-8 lg:px-14 md:pointer-events-none md:absolute md:inset-x-0 md:top-0 md:pt-10">
        <p className="eyebrow mb-4">A morning on the water</p>
        <h2
          id="passage-heading"
          className="display max-w-[14ch] text-[clamp(2rem,5vw,3.5rem)] text-shell md:max-w-[20ch]"
        >
          From the jetty at dawn to copper light
        </h2>
      </div>

      <ol className="md:h-full">
        {chapters.map((chapter, i) => (
          <li
            key={chapter.time}
            className={`ch-panel relative flex min-h-[70svh] flex-col justify-end px-5 py-12 sm:px-8 md:absolute md:inset-0 md:min-h-0 md:h-full md:justify-center md:px-14 ${
              i === 0 ? "" : "md:z-10"
            }`}
            style={{ zIndex: 10 + i }}
          >
            <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
              <Image
                src={chapter.image}
                alt=""
                fill
                sizes="100vw"
                className="ch-media object-cover"
                priority={i === 0}
              />
              <div className="absolute inset-0 bg-linear-to-t from-abyss via-abyss/70 to-abyss/45" />
            </div>

            <div className="relative mx-auto w-full max-w-350">
              <div className="max-w-xl md:pt-24">
                <span className="data block text-[clamp(2.5rem,7vw,5rem)] leading-none text-sun">
                  {chapter.time}
                </span>
                <h3 className="display mt-4 text-[clamp(1.5rem,3.5vw,2.75rem)] text-shell">
                  {chapter.title}
                </h3>
                <p className="mt-4 max-w-[52ch] text-pretty text-sm leading-relaxed text-frond sm:text-base">
                  {chapter.text}
                </p>
                <span className="sr-only">{chapter.alt}</span>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <ul
        className="pointer-events-none absolute right-8 top-1/2 z-30 hidden -translate-y-1/2 space-y-4 lg:block xl:right-14"
        aria-hidden="true"
      >
        {chapters.map((chapter, i) => (
          <li
            key={chapter.time}
            className={`data ch-mark-${i} text-xs`}
            style={{ color: i === 0 ? "#ecf1e8" : "rgba(143,184,166,0.45)" }}
          >
            {chapter.time}
          </li>
        ))}
      </ul>
    </section>
  );
}
