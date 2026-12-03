import { brands } from "@/lib/data";

export default function Brands() {
  // duplicate the list so the marquee loops seamlessly
  const loop = [...brands, ...brands, ...brands, ...brands];

  return (
    <section className="border-b border-slate-200 bg-slate-50 py-10">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500">
          Our Brand Partners
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Authorized dealer of leading solar brands
        </p>
      </div>

      <div className="mt-6 overflow-hidden">
        <div className="flex w-max animate-marquee gap-16 whitespace-nowrap">
          {loop.map((b, i) => (
            <span key={i} className="text-2xl font-extrabold text-slate-400">
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}