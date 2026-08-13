"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { drawFrame, fitCanvas, loadFrames } from "@/lib/frames";
import { HERO_FRAME_COUNT, brand } from "@/lib/site";

const HEADLINE = ["Paddle the", "quiet water"];
export default function Hero() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useGSAP(
    () => {
      const el = canvas.current;
      if (!el) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const state = { frame: 0 };
      let images: HTMLImageElement[] = [];
      let painted = -1;

      // The scrub ticks far more often than the frame index changes, so
      // repainting unconditionally did ~2.7x the necessary canvas work.
      const render = () => {
        const next = Math.round(state.frame);
        if (next === painted) return;
        painted = next;
        drawFrame(el, images[next]);
      };

      const onResize = () => {
        fitCanvas(el);
        painted = -1; // the canvas was cleared by the resize
        render();
      };

      loadFrames(HERO_FRAME_COUNT).then((loaded) => {
        images = loaded;
        fitCanvas(el);
        painted = -1;
        render();
        ScrollTrigger.refresh();
      });

      window.addEventListener("resize", onResize);

      const intro = gsap.timeline({ delay: reduced ? 0 : 0.15 });
      intro.from(".hero-line > span", {
        yPercent: 118,
        duration: 1.15,
        ease: "power4.out",
        stagger: 0.09,
      });
      intro.from(
        ".hero-fade",
        { opacity: 0, y: 18, duration: 0.9, ease: "power2.out", stagger: 0.08 },
        "-=0.65",
      );

      if (reduced) {
        loadFrames(HERO_FRAME_COUNT).then((loaded) => {
          images = loaded;
          state.frame = Math.floor(HERO_FRAME_COUNT * 0.35);
          fitCanvas(el);
          painted = -1;
          render();
        });
        return () => window.removeEventListener("resize", onResize);
      }
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=320%",
          // Lenis already smooths the scroll itself; a large scrub value on
          // top of that stacks a second lag and makes the footage feel like
          // it is trailing the wheel.
          scrub: 0.25,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(
        state,
        {
          frame: HERO_FRAME_COUNT - 1,
          ease: "none",
          snap: { frame: 1 },
          duration: 1,
          onUpdate: render,
        },
        0,
      );

      tl.to(
        ".hero-copy",
        { opacity: 0, y: -60, ease: "none", duration: 0.26 },
        0,
      );

      tl.fromTo(
        ".hero-veil",
        { opacity: 0 },
        { opacity: 0.5, ease: "none", duration: 1 },
        0,
      );

      return () => window.removeEventListener("resize", onResize);
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative h-svh w-full overflow-hidden bg-abyss"
      aria-label="Rakaya - kayaking in Kannur"
    >
      <canvas
        ref={canvas}
        className="absolute inset-0 h-full w-full will-change-transform"
        aria-hidden="true"
      />
      <p className="sr-only">
        First-person footage of a kayak being paddled down a river channel.
      </p>

      <div
        className="hero-veil pointer-events-none absolute inset-0 bg-abyss will-change-[opacity]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[74%] bg-linear-to-t from-abyss via-abyss/70 to-transparent sm:h-[58%] sm:via-abyss/55"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-abyss/80 via-abyss/30 to-transparent"
        aria-hidden="true"
      />
      <div className="hero-copy absolute inset-0 flex flex-col justify-end will-change-[transform,opacity] px-5 pb-[max(4rem,calc(env(safe-area-inset-bottom)+2.5rem))] sm:px-8 sm:pb-20 lg:px-14 lg:pb-24">
        <div className="mx-auto w-full max-w-350">
          <p className="eyebrow hero-fade mb-6 sm:mb-8">
            {brand.place} · {brand.parent}
          </p>

          <h1 className="display text-shell text-[clamp(3rem,12.5vw,10.5rem)]">
            {HEADLINE.map((line) => (
              <span className="line-mask hero-line" key={line}>
                <span>{line}</span>
              </span>
            ))}
          </h1>

          <div className="mt-8 flex flex-col gap-7 sm:mt-10 lg:flex-row lg:items-end lg:justify-between">
            <p className="hero-fade max-w-md text-pretty text-base leading-relaxed text-frond sm:text-lg">
              Sunrise kayaking through the backwaters and mangrove channels of
              Kannur. Three slots every morning, from six.
            </p>

            <div className="hero-fade flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#routes"
                className="group inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-shell px-6 py-3.5 text-sm font-semibold text-abyss transition-colors duration-300 hover:bg-sun sm:px-7 sm:py-4"
              >
                See the experiences
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
              <a
                href="#book"
                className="whitespace-nowrap rounded-full border border-frond/35 px-6 py-3.5 text-sm font-semibold text-shell transition-colors duration-300 hover:border-shell sm:px-7 sm:py-4"
              >
                Book a seat
              </a>
            </div>
          </div>
        </div>
      </div>

      <div
        className="hero-fade pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block"
        aria-hidden="true"
      >
        <span className="data text-[0.625rem] uppercase tracking-[0.3em] text-frond/70">
          Scroll
        </span>
      </div>
    </section>
  );
}
