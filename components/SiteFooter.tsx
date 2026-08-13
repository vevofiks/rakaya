import { brand, nav } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="border-t border-frond/12 bg-abyss px-5 py-16 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-350">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="display text-3xl text-shell">{brand.name}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-frond">
              {brand.tagline}. Small groups, local guides, departures set by the
              tide.
            </p>
          </div>

          <div>
            <h2 className="eyebrow mb-4">Sections</h2>
            <ul className="space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-frond transition-colors hover:text-shell"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow mb-4">Find us</h2>
            <address className="space-y-1 text-sm not-italic leading-relaxed text-frond">
              {brand.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={`mailto:${brand.email}`}
              className="data mt-4 block text-sm text-shell transition-colors hover:text-sun"
            >
              {brand.email}
            </a>
          </div>
        </div>

        <div className="waterline my-12" aria-hidden="true" />

        <div className="flex flex-col gap-6 text-xs text-frond/65 sm:flex-row sm:items-end sm:justify-between">
          <p className="data">
            © {new Date().getFullYear()} {brand.name} {brand.parent}.{" "}
            {brand.place}.
          </p>
          <p className="data sm:text-right">
            Booking{" "}
            <a
              href={`tel:${brand.phoneHref}`}
              className="text-shell transition-colors hover:text-sun"
            >
              {brand.phone}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
