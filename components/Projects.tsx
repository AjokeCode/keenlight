import Image from "next/image";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
            Recent Projects
          </p>
          <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">
            Real installations. Real results.
          </h2>
          <p className="mt-4 text-slate-600">
            A look at some of the systems we have installed for our clients.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <figure
              key={p.src}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                unoptimized
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-sm text-white">
                {p.location && (
                  <span className="mb-1 block text-xs font-semibold text-brand-400">
                    {p.location}
                  </span>
                )}
                {p.alt}
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-slate-500">
          More projects available on request
        </p>
      </div>
    </section>
  );
}