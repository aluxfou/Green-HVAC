"use client";

import { useState, type FormEvent } from "react";
import { FiPhoneCall, FiCheckCircle, FiArrowRight } from "react-icons/fi";
import Reveal from "./Reveal";
import { services } from "@/lib/content";
import { site } from "@/lib/site";

/**
 * CONTACT FORM — the page's primary conversion point.
 *
 * ENDPOINT: defaults to the built-in /api/lead route. If you deploy
 * fully static, swap in a Formspree/Zapier/Make webhook URL below.
 */
const ENDPOINT = "/api/lead";

const inputCls =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-pine placeholder:text-slate-400 focus:border-leaf focus:outline-none focus:ring-2 focus:ring-leaf/30 transition-colors";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="estimate" className="bg-pine">
      <div className="mx-auto max-w-page px-4 py-16 md:px-6 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          {/* ── Left: reassurance ── */}
          <Reveal>
            <div className="text-white">
              <p className="eyebrow text-amber">Fast booking · No pressure</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
                Claim Your $199 Cleaning Special
              </h2>
              <p className="mt-4 text-lg text-white/80">
                Sixty seconds to book. We&rsquo;ll call back — usually within
                the hour during business hours — to confirm your slot. Need a
                repair instead? Same form, same fast response, free estimate.
              </p>

              <ul className="mt-8 space-y-4">
                {[
                  "Response within 1 business hour",
                  "$199 is the full price — confirmed in writing before we start",
                  "Same-day appointments usually available",
                  "Your information is never sold or shared",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-white/85">
                    <FiCheckCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-leaf" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-10 rounded-card bg-white/5 p-6">
                <p className="text-sm font-bold uppercase tracking-wider text-white/60">
                  Prefer to talk right now?
                </p>
                <a
                  href={site.phoneHref}
                  className="mt-1 inline-flex items-center gap-2 font-display text-2xl font-extrabold text-leaf hover:text-white transition-colors"
                >
                  <FiPhoneCall aria-hidden="true" />
                  {site.phone}
                </a>
                <p className="mt-1 text-sm text-white/70">{site.hours}</p>
              </div>
            </div>
          </Reveal>

          {/* ── Right: form ── */}
          <Reveal delay={0.1}>
            <div className="rounded-card bg-white p-6 shadow-2xl md:p-8">
              {status === "success" ? (
                <div className="flex min-h-[28rem] flex-col items-center justify-center text-center">
                  <FiCheckCircle aria-hidden="true" className="h-14 w-14 text-leaf" />
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-pine">
                    Request received
                  </h3>
                  <p className="mt-2 max-w-sm text-slate-500">
                    We&rsquo;ll call you back shortly — usually within the hour
                    during business hours. Need help sooner? Call{" "}
                    <a href={site.phoneHref} className="font-bold text-leaf">
                      {site.phone}
                    </a>
                    .
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-sm font-bold text-pine">
                        Full name *
                      </label>
                      <input id="name" name="name" required autoComplete="name" placeholder="Jane Smith" className={inputCls} />
                    </div>
                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-sm font-bold text-pine">
                        Phone *
                      </label>
                      <input id="phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel" minLength={10} placeholder="(206) 555-0100" className={inputCls} />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-sm font-bold text-pine">
                        Email
                      </label>
                      <input id="email" name="email" type="email" autoComplete="email" placeholder="jane@email.com" className={inputCls} />
                    </div>
                    <div>
                      <label htmlFor="address" className="mb-1.5 block text-sm font-bold text-pine">
                        Home address
                      </label>
                      <input id="address" name="address" autoComplete="street-address" placeholder="123 Main St, Seattle" className={inputCls} />
                    </div>
                    <div>
                      <label htmlFor="service" className="mb-1.5 block text-sm font-bold text-pine">
                        Service needed *
                      </label>
                      <select id="service" name="service" required defaultValue="$199 Complete Home Cleaning Special" className={inputCls}>
                        <option value="$199 Complete Home Cleaning Special">
                          $199 Complete Cleaning Special (Furnace + Ducts + Dryer Vent)
                        </option>
                        {services.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="Not sure">Not sure — help me figure it out</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="date" className="mb-1.5 block text-sm font-bold text-pine">
                        Preferred appointment date
                      </label>
                      <input id="date" name="date" type="date" min={new Date().toISOString().split("T")[0]} className={inputCls} />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="description" className="mb-1.5 block text-sm font-bold text-pine">
                        Message
                      </label>
                      <textarea
                        id="description"
                        name="description"
                        rows={3}
                        placeholder="e.g., Two-story home, gas furnace in the garage, dryer on the second floor…"
                        className={inputCls}
                      />
                    </div>
                  </div>

                  {/* Honeypot — hidden from humans, catches bots */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="company">Company</label>
                    <input id="company" name="company" tabIndex={-1} autoComplete="off" />
                  </div>

                  {status === "error" && (
                    <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                      The request didn&rsquo;t go through. Please try again, or
                      call us at {site.phone}.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    aria-busy={status === "sending"}
                    className="btn-primary mt-6 w-full text-lg disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "sending" ? "Sending…" : "Claim My $199 Special"}
                    {status !== "sending" && <FiArrowRight aria-hidden="true" />}
                  </button>
                  <p className="mt-3 text-center text-xs text-slate-500">
                    100% free, zero obligation — if you don&rsquo;t hire us, you owe
                    nothing. We never sell your information.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
