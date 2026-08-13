"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { routes } from "@/lib/site";

export default function RouteRail() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
          handheld: "(max-width: 1023px)",
          reduced: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { desktop, reduced } = ctx.conditions as Record<string, boolean>;

          if (reduced) {
            gsap.set(".route-card", { opacity: 1, y: 0 });
            return;
          }

          if (desktop) {
            const el = track.current;
            if (!el) return;

            // Function form so the distance is recomputed on resize.
            const distance = () => el.scrollWidth - window.innerWidth + 112;

            const fill = root.current?.querySelector(".rail-fill");

            const tween = gsap.to(el, {
              x: () => -distance(),
              ease: "none",
              scrollTrigger: {
                trigger: root.current,
                start: "top top",
                end: () => "+=" + distance(),
                pin: true,
                scrub: 0.8,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  if (fill) gsap.set(fill, { scaleX: self.progress });
                },
              },
            });

            // Each card lifts slightly as it reaches the middle of the screen.
            gsap.utils.toArray<HTMLElement>(".route-card").forEach((card) => {
              gsap.fromTo(
                card.querySelector(".route-media"),
                { scale: 1.12 },
                {
                  scale: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: card,
                    containerAnimation: tween,
                    start: "left right",
                    end: "right left",
                    scrub: true,
                  },
                },
              );
            });
            return;
          }

          // Handheld: plain reveal per card.
          gsap.from(".route-card", {
            opacity: 0,
            y: 48,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: { trigger: ".route-list", start: "top 80%" },
          });
        },
      );
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="routes"
      className="relative overflow-hidden border-t border-frond/10 bg-brine lg:h-svh"
      aria-labelledby="routes-heading"
    >
      <div className="flex h-full flex-col">
        <div className="mx-auto w-full max-w-350 shrink-0 px-5 pt-24 sm:px-8 lg:px-14 lg:pt-16">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div>
              <p className="eyebrow mb-3">What we run</p>
              <h2
                id="routes-heading"
                className="display max-w-[16ch] text-[clamp(2rem,4vw,3rem)] text-shell lg:max-w-none"
              >
                Four ways onto the water
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-frond lg:max-w-sm lg:text-right">
              Sunrise slots run 6:00, 7:00 and 8:00 every morning. Book the six
              if you want the colour.
            </p>
          </div>

          <div className="mt-5 hidden items-center gap-5 lg:flex">
            <div className="h-px flex-1 bg-frond/20">
              <div className="rail-fill h-full origin-left scale-x-0 bg-jade" />
            </div>
            <span className="data text-xs text-frond">
              {routes.length} experiences
            </span>
          </div>
        </div>

        <div className="route-list flex-1 lg:min-h-0">
          <div
            ref={track}
            className="flex flex-col gap-6 px-5 py-14 sm:px-8 lg:h-full lg:flex-row lg:items-stretch lg:gap-8 lg:px-14 lg:py-10 lg:will-change-transform"
          >
            {routes.map((route) => (
              <article
                key={route.code}
                className="route-card group relative flex shrink-0 flex-col overflow-hidden rounded-3xl bg-abyss ring-1 ring-frond/12 lg:h-full lg:min-h-0 lg:w-[min(42vw,540px)]"
              >
                <div className="relative aspect-4/3 shrink-0 overflow-hidden lg:aspect-auto lg:h-[40%] lg:min-h-0">
                  <Image
                    src={route.image}
                    alt={route.alt}
                    fill
                    sizes="(max-width: 1023px) 92vw, 540px"
                    className="route-media object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-linear-to-t from-abyss via-abyss/25 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="data absolute left-5 top-5 rounded-full bg-abyss/70 px-3 py-1.5 text-[0.6875rem] text-frond backdrop-blur-sm">
                    {route.code}
                  </span>
                  <span className="data absolute right-5 top-5 rounded-full bg-sun px-3 py-1.5 text-[0.6875rem] font-semibold text-abyss">
                    {route.price}
                  </span>
                </div>

                <div className="flex flex-1 flex-col overflow-hidden p-6 sm:p-8 lg:min-h-0 lg:p-7">
                  <div className="shrink-0">
                    <p className="eyebrow mb-2 truncate">{route.place}</p>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="display text-[clamp(1.5rem,2.4vw,1.875rem)] text-shell">
                        {route.name}
                      </h3>
                      {route.malayalam ? (
                        <span lang="ml" className="text-sm text-jade/90">
                          {route.malayalam}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-3 min-h-0 flex-1 overflow-hidden">
                    <p className="line-clamp-3 max-w-[46ch] text-pretty text-sm leading-relaxed text-frond">
                      {route.blurb}
                    </p>
                  </div>

                  <dl className="mt-5 grid shrink-0 grid-cols-2 gap-x-5 gap-y-3 border-t border-frond/12 pt-4">
                    {[
                      ["Starts", route.time],
                      ["On water", route.duration],
                      ["Includes", route.includes],
                      ["Suited to", route.grade],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <dt className="text-[0.6875rem] uppercase tracking-[0.14em] text-frond/60">
                          {label}
                        </dt>
                        <dd className="data mt-1 text-[0.8125rem] leading-snug text-shell">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
