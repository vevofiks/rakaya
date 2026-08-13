"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { loadFrames, offProgress } from "@/lib/frames";
import { HERO_FRAME_COUNT, brand } from "@/lib/site";

function statusFor(pct: number) {
  if (pct < 35) return "Reading the tide";
  if (pct < 75) return "Opening the channel";
  if (pct < 100) return "Boats in the water";
  return "Ready";
}

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let alive = true;
    let raf = 0;
    let shown = 0;
    let target = 0;

    const onProgress = (ratio: number) => {
      target = ratio;
    };

    const tick = () => {
      if (!alive) return;
      shown += Math.max((target - shown) * 0.06, target > shown ? 0.004 : 0);
      if (shown > target) shown = target;
      setPct(Math.min(100, Math.round(shown * 100)));

      if (target >= 1 && shown >= 0.999) {
        setPct(100);
        setDone(true);
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    loadFrames(HERO_FRAME_COUNT, onProgress);
    raf = requestAnimationFrame(tick);

    const bail = window.setTimeout(() => {
      if (alive) {
        setPct(100);
        setDone(true);
      }
    }, 12000);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.clearTimeout(bail);
      offProgress(onProgress);
    };
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.to(".pre-crest", {
        xPercent: -50,
        duration: 7,
        ease: "none",
        repeat: -1,
      });
      gsap.fromTo(
        ".pre-word span",
        { yPercent: 110 },
        { yPercent: 0, duration: 1, ease: "power4.out", stagger: 0.05 },
      );
    },
    { scope: root },
  );

  useGSAP(
    () => {
      if (!done) return;

      if (prefersReducedMotion()) {
        gsap.set(root.current, { autoAlpha: 0, display: "none" });
        return;
      }

      gsap
        .timeline({ delay: 0.35 })
        .to(".pre-water", {
          height: "100%",
          duration: 0.75,
          ease: "power2.inOut",
        })
        .to(".pre-crest", { opacity: 0, duration: 0.3 }, "<")
        .to(".pre-fade", { opacity: 0, duration: 0.4, stagger: 0.05 }, "<0.2")
        .to(root.current, { yPercent: -100, duration: 1.1, ease: "expo.inOut" })
        .set(root.current, { display: "none" });
    },
    { dependencies: [done] },
  );

  return (
    <div
      ref={root}
      className="fixed inset-0 z-120 overflow-hidden bg-abyss"
      role="status"
      aria-live="polite"
    >
      <span className="sr-only">Loading Rakaya, {pct} percent</span>

      <div
        className="pre-water absolute inset-x-0 bottom-0 bg-tide/55"
        style={{ height: `${pct}%` }}
        aria-hidden="true"
      >
        <svg
          className="pre-crest absolute -top-16 left-0 h-16 w-[200%]"
          viewBox="0 0 2880 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,100 C240,20 480,180 720,100 C960,20 1200,180 1440,100 C1680,20 1920,180 2160,100 C2400,20 2640,180 2880,100 L2880,200 L0,200 Z"
            className="fill-tide/55"
          />
          <path
            d="M0,100 C240,20 480,180 720,100 C960,20 1200,180 1440,100 C1680,20 1920,180 2160,100 C2400,20 2640,180 2880,100"
            fill="none"
            className="stroke-jade/45"
            strokeWidth="4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div className="grain" aria-hidden="true" />

      <div className="relative flex h-full flex-col justify-between px-5 py-6 sm:px-8 sm:py-8 lg:px-14">
        <div className="pre-fade flex items-baseline justify-between">
          <span className="eyebrow">{brand.parent}</span>
          <span className="eyebrow">{brand.place}</span>
        </div>

        <div className="flex flex-col items-center text-center">
          <p className="pre-word display flex overflow-hidden text-[clamp(3.5rem,17vw,14rem)] leading-[0.85] text-shell">
            {"Rakaya".split("").map((letter, i) => (
              <span key={`${letter}-${i}`} className="inline-block">
                {letter}
              </span>
            ))}
          </p>

          <p className="pre-fade eyebrow mt-6 sm:mt-8">{brand.tagline}</p>
        </div>

        <div className="pre-fade flex items-end justify-between gap-6">
          <p className="text-sm leading-relaxed text-frond">
            {statusFor(pct)}
            <span aria-hidden="true">…</span>
          </p>
          <span className="data text-[clamp(2.5rem,7vw,5rem)] leading-none text-shell tabular-nums">
            {String(pct).padStart(3, "0")}
          </span>
        </div>
      </div>
    </div>
  );
}
