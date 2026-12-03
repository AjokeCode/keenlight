import { reasons } from "@/lib/data";

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-ink py-20 text-white">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-400">
            Why Keenlight
          </p>
          <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">
            Built on trust and expertise
          </h2>
          <p className="mt-4 text-slate-300">
            We deliver genuine products and expert installation so your power
            stays on, day and night.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <span className="text-4xl font-extrabold text-brand-400">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg font-bold">{r.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}