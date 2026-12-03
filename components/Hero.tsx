import Image from "next/image";
import { heroImage, recentInstall, wa } from "@/lib/data";

const stats = [
  { value: "5", label: "Trusted brand partners" },
  { value: "24/7", label: "Clean, quiet power" },
  { value: "Home+", label: "Residential & industrial" },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Image
        src={heroImage.src}
        alt={heroImage.alt}
        fill
        priority
        unoptimized
        className="-z-10 object-cover opacity-30"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="mb-4 inline-block rounded-full border border-brand-400/40 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-400">
            Solar installers across Nigeria
          </p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
            Smart energy choices for a brighter sustainable future
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-300">
            Keenlight Nigeria Limited supplies and installs solar panels, hybrid
            inverters and lithium batteries for homes, offices and industries.
            Say goodbye to power cuts and fuel bills.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#quote"
              className="rounded-full bg-brand-500 px-7 py-3 font-semibold text-ink transition hover:bg-brand-400"
            >
              Book a Free Quote
            </a>
            <a
              href={wa("Hello Keenlight, I'd like to go solar.")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/30 px-7 py-3 font-semibold transition hover:bg-white/10"
            >
              Chat on WhatsApp
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-2xl font-extrabold text-brand-400">{s.value}</dt>
                <dd className="text-xs text-slate-400">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl">
            <Image
              src={recentInstall.src}
              alt={recentInstall.alt}
              fill
              unoptimized
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white px-5 py-3 text-ink shadow-xl">
            <p className="text-xs font-medium text-slate-500">Recent install</p>
            <p className="font-bold">Deye hybrid + lithium rack</p>
          </div>
        </div>
      </div>
    </section>
  );
}