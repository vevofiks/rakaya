"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { brand, nav } from "@/lib/site";

export default function SiteNav() {
  const root = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useGSAP(
    () => {
      const bar = root.current;
      if (!bar) return;

      const show = gsap.quickTo(bar, "yPercent", {
        duration: 0.45,
        ease: "power3.out",
      });

      ScrollTrigger.create({
        start: "top -120",
        end: 99999,
        onUpdate: (self) => {
          if (open) return;
          show(self.direction === 1 && self.scroll() > 400 ? -140 : 0);
        },
        onToggle: (self) => {
          gsap.to(".nav-shell", {
            backgroundColor: self.isActive
              ? "rgba(4,16,13,0.72)"
              : "rgba(4,16,13,0)",
            backdropFilter: self.isActive ? "blur(12px)" : "blur(0px)",
            duration: 0.4,
          });
        },
      });
    },
    { scope: root, dependencies: [open] },
  );

  useGSAP(
    () => {
      const el = panel.current;
      if (!el) return;

      if (open) {
        gsap.set(el, { display: "flex" });
        gsap
          .timeline()
          .fromTo(
            el,
            { clipPath: "inset(0 0 100% 0)" },
            { clipPath: "inset(0 0 0% 0)", duration: 0.6, ease: "expo.out" },
          )
          .from(
            ".menu-item",
            {
              yPercent: 110,
              duration: 0.55,
              ease: "power3.out",
              stagger: 0.06,
            },
            "-=0.3",
          );
      } else {
        gsap.to(el, {
          clipPath: "inset(0 0 100% 0)",
          duration: 0.45,
          ease: "expo.in",
          onComplete: () => gsap.set(el, { display: "none" }),
        });
      }
    },
    { dependencies: [open] },
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        ref={root}
        className="fixed inset-x-0 top-0 z-100 will-change-transform"
      >
        <div className="nav-shell">
        <div className="mx-auto flex max-w-350 items-center justify-between px-5 py-4 sm:px-8 sm:py-5 lg:px-14">
          <a
            href="#main"
            className="display text-xl tracking-tight text-shell [text-shadow:0_1px_10px_rgb(4_16_13/0.75)] sm:text-2xl"
            translate="no"
          >
            {brand.name}
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-shell/85 [text-shadow:0_1px_10px_rgb(4_16_13/0.75)] transition-colors duration-300 hover:text-shell"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#book"
              className="hidden rounded-full bg-shell px-5 py-2.5 text-sm font-semibold text-abyss transition-colors duration-300 hover:bg-sun sm:inline-block"
            >
              Book
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-frond/30 text-shell transition-colors duration-300 hover:border-shell lg:hidden"
            >
              <span className="sr-only">
                {open ? "Close menu" : "Open menu"}
              </span>
              {/* Two bars that rotate into the X rather than a second icon.
                  Both share one origin, so the cross is always symmetric —
                  the old path was drawn in an 18x12 box and came out squashed. */}
              <span className="relative block h-4 w-4" aria-hidden="true">
                <span
                  className={`absolute left-0 top-1/2 h-[1.5px] w-full rounded-full bg-current transition-transform duration-300 ease-water ${
                    open ? "rotate-45" : "-translate-y-1"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1/2 h-[1.5px] w-full rounded-full bg-current transition-transform duration-300 ease-water ${
                    open ? "-rotate-45" : "translate-y-1"
                  }`}
                />
              </span>
            </button>
            </div>
          </div>
        </div>
      </header>

      {/*
        Deliberately a sibling of the bar, not a child.

        The bar is transformed (hide-on-scroll plus will-change), and a
        transformed ancestor becomes the containing block for position:fixed
        descendants — nested here, `inset-0` resolved to the bar's own ~128px
        box instead of the viewport, so the panel was clipped and its first
        item sat above the fold. Outside the transform it fills the screen.
      */}
      <div
        id="mobile-menu"
        ref={panel}
        className="fixed inset-0 z-90 hidden overflow-y-auto overscroll-contain bg-abyss lg:hidden!"
      >
        {/* min-h-full + auto margins centre the content but still allow
            scrolling when it is taller than the viewport; plain
            justify-center makes the overflowing top unreachable. */}
        <div className="flex min-h-full flex-col justify-center px-5 pt-24 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-8">
          <nav aria-label="Mobile">
            <ul>
              {nav.map((item) => (
                <li key={item.href} className="line-mask">
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="menu-item display block py-2 text-[clamp(2rem,9vw,3.5rem)] text-shell"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="menu-item mt-10 border-t border-frond/20 pt-6">
            <p className="data text-sm text-frond">{brand.phone}</p>
            <p className="data mt-1 text-sm text-frond">{brand.email}</p>
          </div>
        </div>
      </div>
    </>
  );
}
