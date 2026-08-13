"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

/**
 * Drives the page with Lenis and hands the frame loop to GSAP's ticker, so
 * smooth scrolling and every ScrollTrigger read from the same clock. Running
 * two independent RAF loops is what makes scrubbed animation feel loose.
 */
export default function SmoothScroll() {
  useEffect(() => {
    // Marks that JS is live, so CSS can safely pre-hide animated elements.
    document.documentElement.classList.add("js-ready");

    if (prefersReducedMotion()) {
      // Native scrolling only. ScrollTrigger still works; nothing is smoothed.
      return () => {
        document.documentElement.classList.remove("js-ready");
      };
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Anchor links have to go through Lenis or they fight the smoothing.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      const href = link?.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: 0, duration: 1.4 });
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(raf);
      lenis.destroy();
      document.documentElement.classList.remove("js-ready");
    };
  }, []);

  return null;
}
