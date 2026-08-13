"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { brand, faqs, routes } from "@/lib/site";

export default function Booking() {
  const root = useRef<HTMLElement>(null);
  const [sent, setSent] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".book-line > span", {
          yPercent: 115,
          duration: 1,
          ease: "power4.out",
          stagger: 0.08,
          scrollTrigger: { trigger: root.current, start: "top 72%" },
        });
        gsap.from(".book-rise", {
          opacity: 0,
          y: 32,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: { trigger: ".book-body", start: "top 82%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="book"
      className="relative border-t border-frond/10 bg-tide px-5 py-24 sm:px-8 sm:py-32 lg:px-14 lg:py-40"
      aria-labelledby="book-heading"
    >
      <div className="grain" aria-hidden="true" />

      <div className="relative mx-auto max-w-350">
        <p className="eyebrow mb-6">Book a seat</p>
        <h2
          id="book-heading"
          className="display text-[clamp(2.5rem,9vw,7rem)] text-shell"
        >
          {["Come and see", "the quiet part"].map((line) => (
            <span className="line-mask book-line" key={line}>
              <span>{line}</span>
            </span>
          ))}
        </h2>

        <div className="book-body mt-16 grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <form
            className="book-rise space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-xs uppercase tracking-[0.16em] text-frond"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className="w-full rounded-xl border border-frond/25 bg-abyss/40 px-4 py-3.5 text-base text-shell placeholder:text-frond/45 focus:border-jade"
                  placeholder="Meera Prasad…"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-xs uppercase tracking-[0.16em] text-frond"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  required
                  className="w-full rounded-xl border border-frond/25 bg-abyss/40 px-4 py-3.5 text-base text-shell placeholder:text-frond/45 focus:border-jade"
                  placeholder="you@example.com…"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="route"
                className="mb-2 block text-xs uppercase tracking-[0.16em] text-frond"
              >
                Route
              </label>
              <select
                id="route"
                name="route"
                defaultValue={routes[0].name}
                className="w-full rounded-xl border border-frond/25 bg-abyss px-4 py-3.5 text-base text-shell focus:border-jade"
              >
                {routes.map((r) => (
                  <option key={r.code} value={r.name} className="bg-abyss">
                    {r.name} - {r.place} ({r.price})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="note"
                className="mb-2 block text-xs uppercase tracking-[0.16em] text-frond"
              >
                Anything we should know
              </label>
              <textarea
                id="note"
                name="note"
                rows={4}
                autoComplete="off"
                className="w-full resize-y rounded-xl border border-frond/25 bg-abyss/40 px-4 py-3.5 text-base text-shell placeholder:text-frond/45 focus:border-jade"
                placeholder="Four of us, first week of October, nobody has paddled before…"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-shell px-8 py-4 text-sm font-semibold text-abyss transition-colors duration-300 hover:bg-sun sm:w-auto"
            >
              Send enquiry
            </button>

            <p aria-live="polite" className="data text-xs text-frond/70">
              {sent
                ? "Enquiry noted. We reply within a day, usually the same evening."
                : "We reply within a day, usually the same evening."}
            </p>
          </form>

          <div className="book-rise">
            <h3 className="eyebrow mb-6">Before you book</h3>
            <dl className="divide-y divide-frond/15 border-y border-frond/15">
              {faqs.map((faq) => (
                <div key={faq.q}>
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-base font-semibold text-shell marker:hidden [&::-webkit-details-marker]:hidden">
                      <dt>{faq.q}</dt>
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-jade transition-transform duration-300 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <dd className="max-w-[52ch] pb-5 text-sm leading-relaxed text-frond">
                      {faq.a}
                    </dd>
                  </details>
                </div>
              ))}
            </dl>

            <div className="mt-10 space-y-1.5">
              <a
                href={`tel:${brand.phoneHref}`}
                className="data block text-lg text-shell transition-colors hover:text-sun"
              >
                {brand.phone}
              </a>
              <a
                href={`mailto:${brand.email}`}
                className="data block text-lg text-shell transition-colors hover:text-sun"
              >
                {brand.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
