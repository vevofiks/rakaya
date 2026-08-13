"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { gallery } from "@/lib/site";

export default function Gallery() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const strips = gsap.utils.toArray<HTMLElement>(".g-strip");

        strips.forEach((strip, row) => {
          const dir = row === 0 ? -1 : 1;
          gsap.set(strip, { xPercent: dir === -1 ? 0 : -50 });

          const drift = gsap.to(strip, {
            xPercent: dir === -1 ? -50 : 0,
            ease: "none",
            duration: row === 0 ? 42 : 52,
            repeat: -1,
          });

          gsap.to(drift, {
            timeScale: 3.4,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
              onUpdate: (self) => {
                drift.timeScale(1 + Math.abs(self.getVelocity()) / 1600);
              },
            },
          });
        });
      });
    },
    { scope: root },
  );

  const rows = [gallery, [...gallery].reverse()];

  return (
    <section
      ref={root}
      className="overflow-hidden border-t border-frond/10 bg-abyss py-24 sm:py-32"
      aria-labelledby="gallery-heading"
    >
      <div className="mx-auto mb-14 max-w-350 px-5 sm:mb-20 sm:px-8 lg:px-14">
        <p className="eyebrow mb-5">From the boat</p>
        <h2
          id="gallery-heading"
          className="display max-w-[18ch] text-[clamp(2rem,5vw,3.75rem)] text-shell"
        >
          Channels, roots and the light at the end of them
        </h2>
      </div>

      <div className="space-y-5 sm:space-y-6">
        {rows.map((row, i) => (
          <div key={i} className="flex w-max gap-5 sm:gap-6 g-strip">
            {[...row, ...row].map((shot, j) => (
              <figure
                key={`${shot.src}-${j}`}
                className="relative h-[38vw] max-h-80 min-h-45 w-[62vw] shrink-0 overflow-hidden rounded-2xl sm:w-[36vw] lg:w-[26vw]"
              >
                <Image
                  src={shot.src}
                  alt={j < row.length ? shot.alt : ""}
                  fill
                  sizes="(max-width: 640px) 62vw, (max-width: 1024px) 36vw, 26vw"
                  className="object-cover"
                  aria-hidden={j >= row.length}
                />
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
