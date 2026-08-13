"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { guides } from "@/lib/site";

export default function Guides() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".guide-card", {
          opacity: 0,
          y: 56,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: { trigger: root.current, start: "top 76%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="guides"
      className="border-t border-frond/10 bg-brine px-5 py-24 sm:px-8 sm:py-32 lg:px-14"
      aria-labelledby="guides-heading"
    >
      <div className="mx-auto max-w-350">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-5">Who takes you out</p>
            <h2
              id="guides-heading"
              className="display max-w-[15ch] text-[clamp(2.25rem,6vw,4.5rem)] text-shell"
            >
              Guides who grew up on this water
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-frond">
            Both hold a current lifesaving certificate and carry a VHF radio.
            Either one can call a route off, and neither needs a reason beyond
            the water.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 sm:mt-20 md:grid-cols-2 lg:gap-10">
          {guides.map((guide) => (
            <li
              key={guide.name}
              className="guide-card group overflow-hidden rounded-3xl bg-abyss ring-1 ring-frond/12"
            >
              <div className="relative aspect-5/4 overflow-hidden">
                <Image
                  src={guide.image}
                  alt={guide.alt}
                  fill
                  sizes="(max-width: 767px) 92vw, 46vw"
                  className="object-cover transition-transform duration-900 ease-water group-hover:scale-[1.04]"
                />
                <div
                  className="absolute inset-0 bg-linear-to-t from-abyss/85 to-transparent"
                  aria-hidden="true"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="display text-2xl text-shell sm:text-3xl">
                    {guide.name}
                  </h3>
                  <span className="data shrink-0 text-xs text-frond">
                    {guide.since}
                  </span>
                </div>
                <p className="eyebrow mt-3 normal-case tracking-[0.14em]">
                  {guide.role}
                </p>
                <p className="mt-5 max-w-[46ch] text-pretty text-sm leading-relaxed text-frond sm:text-base">
                  {guide.note}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
