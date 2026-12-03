import Image from "next/image";
import { customPackage, packages, packagesImage, wa } from "@/lib/data";

function Check() {
  return (
    <svg
      className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path d="M16.7 5.3a1 1 0 010 1.4l-7 7a1 1 0 01-1.4 0l-3-3a1 1 0 111.4-1.4L9 11.6l6.3-6.3a1 1 0 011.4 0z" />
    </svg>
  );
}

export default function Packages() {
  return (
    <section id="packages" className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
            Our Packages
          </p>
          <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">
            Transparent pricing for every budget
          </h2>
          <p className="mt-4 text-slate-600">
            All packages include installation, testing and after-service
            support. Contact us for a custom quote.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((p) => (
            <article
              key={p.name}
              className={`relative flex flex-col rounded-2xl border p-6 ${
                p.badge
                  ? "border-brand-500 shadow-xl ring-2 ring-brand-500"
                  : "border-slate-200"
              }`}
            >
              {p.badge && (
                <span className="absolute -top-3 left-6 rounded-full bg-brand-500 px-3 py-1 text-xs font-bold">
                  {p.badge}
                </span>
              )}
              <h3 className="text-lg font-bold">{p.name}</h3>
              <p className="mt-3 text-3xl font-extrabold">{p.price}</p>
              <p className="text-xs text-slate-500">
                Starting price · varies by specs
              </p>

              <ul className="mt-6 flex-1 space-y-3 text-sm text-slate-700">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href={wa(
                  `Hello Keenlight, I'm interested in the ${p.name} package (${p.price}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 rounded-full bg-ink px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-slate-700"
              >
                Choose {p.name}
              </a>
            </article>
          ))}
        </div>

        <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-2">
          <article className="rounded-2xl bg-ink p-8 text-white">
            <h3 className="text-2xl font-bold">{customPackage.name}</h3>
            <p className="mt-1 text-slate-300">{customPackage.text}</p>
            <ul className="mt-6 space-y-3 text-sm">
              {customPackage.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <Check />
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#quote"
              className="mt-8 inline-block rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-ink hover:bg-brand-400"
            >
              Request custom quote
            </a>
          </article>

          <div className="relative min-h-64 overflow-hidden rounded-2xl">
            <Image
              src={packagesImage.src}
              alt={packagesImage.alt}
              fill
              unoptimized
              className="object-cover"
            />
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          All prices are starting prices and may vary based on site conditions,
          distance and equipment specifications.
        </p>
      </div>
    </section>
  );
}