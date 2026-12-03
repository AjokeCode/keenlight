


import { navLinks, PHONE_DISPLAY, WHATSAPP_NUMBER } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-slate-950 py-14 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-extrabold text-white">
            Keenlight Nigeria Limited
          </h3>
          <p className="mt-3 text-sm">
            Smart energy choices for a brighter sustainable future. Supply,
            installation and maintenance of solar systems for homes, offices and
            industries.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white">Explore</h4>
          <ul className="mt-3 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-brand-400">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white">Reach us</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-400"
              >
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>Osogbo, Osun State, Nigeria</li>
          </ul>
        </div>
      </div>

      <p className="mx-auto mt-10 max-w-6xl border-t border-white/10 px-4 pt-6 text-xs text-slate-500">
       © 2026 Keenlight Nigeria Limited. All rights reserved.
      </p>
    </footer>
  );
}