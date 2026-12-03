"use client";

import { useState } from "react";
import { PHONE_DISPLAY, wa } from "@/lib/data";

const details = [
  { label: "WhatsApp (Primary)", value: PHONE_DISPLAY },
  { label: "Phone", value: PHONE_DISPLAY },
  { label: "Office Address", value: "Osogbo, Osun State, Nigeria" },
  { label: "Business Hours", value: "Monday – Saturday · 8:00AM – 6:00PM" },
];

const inputClass =
  "mt-1 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    location: "",
    need: "",
  });

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [key]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      "Hello Keenlight, I'd like a free quote.",
      `Name: ${form.name}`,
      `Phone/WhatsApp: ${form.phone}`,
      `Location: ${form.location}`,
      `What I need powered: ${form.need}`,
    ].join("\n");
    window.open(wa(message), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="quote" className="py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
            Get in touch
          </p>
          <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">
            Book a free quote
          </h2>
          <p className="mt-4 text-slate-600">
            Fill the form and we will reach out on WhatsApp right away. No
            stress, no long process.
          </p>

          <ul className="mt-8 space-y-5">
            {details.map((d) => (
              <li key={d.label}>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {d.label}
                </p>
                <p className="font-medium">{d.value}</p>
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 p-6 shadow-lg md:p-8"
        >
          <h3 className="text-xl font-bold">Request a quote</h3>
          <p className="mt-1 text-sm text-slate-500">
            We will reach out on WhatsApp within minutes.
          </p>

          <div className="mt-6 space-y-4">
            <label className="block text-sm font-medium">
              Full name
              <input
                required
                value={form.name}
                onChange={update("name")}
                className={inputClass}
              />
            </label>
            <label className="block text-sm font-medium">
              Phone / WhatsApp number
              <input
                required
                type="tel"
                value={form.phone}
                onChange={update("phone")}
                className={inputClass}
              />
            </label>
            <label className="block text-sm font-medium">
              Location
              <input
                required
                value={form.location}
                onChange={update("location")}
                className={inputClass}
              />
            </label>
            <label className="block text-sm font-medium">
              What do you need powered?
              <textarea
                required
                rows={4}
                value={form.need}
                onChange={update("need")}
                className={inputClass}
              />
            </label>
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-full bg-brand-500 px-6 py-3 font-semibold text-ink transition hover:bg-brand-400"
          >
            Send via WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}