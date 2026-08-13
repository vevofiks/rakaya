"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { manifesto } from "@/lib/site";

export default function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          reduced: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          if (ctx.conditions?.reduced) {
            gsap.set(".m-word", { opacity: 1 });
            gsap.set('[data-anim="rise"]', { opacity: 1, y: 0 });
            return;
          }

          gsap.fromTo(
            ".m-word",
            { opacity: 0.18 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.4,
              scrollTrigger: {
                trigger: ".m-headline",
                start: "top 78%",
                end: "bottom 58%",
                scrub: true,
              },
            },
          );

          gsap.set('[data-anim="rise"]', { y: 24 });
          gsap.to('[data-anim="rise"]', {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: { trigger: ".m-tail", start: "top 82%" },
          });
        },
      );
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative border-t border-frond/10 bg-abyss px-5 py-24 sm:px-8 sm:py-32 lg:px-14 lg:py-40"
    >
      <div className="mx-auto max-w-350">
        <p className="eyebrow mb-10 sm:mb-14">{manifesto.eyebrow}</p>

        <h2 className="m-headline display max-w-[22ch] text-[clamp(1.75rem,5.2vw,4.25rem)] leading-[1.06] text-shell">
          {manifesto.lines.map((line) => (
            <span key={line} className="block">
              {line.split(" ").map((word, i) => (
                <span key={`${word}-${i}`} className="m-word inline-block">
                  {word}
                  {" "}
                </span>
              ))}
            </span>
          ))}
        </h2>

        <div className="m-tail mt-16 grid gap-12 sm:mt-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div className="space-y-6" data-anim="rise">
            {manifesto.body.map((para) => (
              <p
                key={para.slice(0, 24)}
                className="max-w-[58ch] text-pretty text-base leading-[1.75] text-frond sm:text-lg"
              >
                {para}
              </p>
            ))}
          </div>

          <dl
            className="grid grid-cols-3 gap-6 self-start border-t border-frond/15 pt-8 lg:gap-4"
            data-anim="rise"
          >
            {manifesto.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="data block text-[clamp(1.75rem,4.5vw,3rem)] leading-none text-jade">
                    {stat.value}
                  </span>
                  <span className="mt-3 block text-xs leading-snug text-frond/80 sm:text-sm">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
