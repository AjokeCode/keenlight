import { services, wa } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
            Our Services
          </p>
          <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">
            Everything solar, done properly
          </h2>
          <p className="mt-4 text-slate-600">
            Dealers in all kinds of solar equipment, with full installation and
            maintenance for residential and industrial needs.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <article
              key={s.title}
              className="flex flex-col rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 font-bold text-brand-600">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 flex-1 text-sm text-slate-600">{s.text}</p>
              <a
                href={wa(`Hello Keenlight, I'm interested in: ${s.title}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 text-sm font-semibold text-brand-600 hover:underline"
              >
                Message us about this →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}