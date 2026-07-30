import { FiCheck, FiPhoneCall, FiArrowRight, FiCamera, FiClock } from "react-icons/fi";
import Reveal from "./Reveal";
import { site } from "@/lib/site";

/**
 * OFFER — the value-stack section. One card, two halves: the promise
 * on the left, the itemized math on the right. Ends in both CTAs.
 */
export default function Offer() {
  return (
    <section id="offer" className="bg-white">
      <div className="mx-auto max-w-page px-4 py-16 md:px-6 md:py-24">
        <Reveal>
          <div className="overflow-hidden rounded-card bg-pine text-white shadow-lift">
            <div className="grid md:grid-cols-2">
              {/* ── Left: the promise ── */}
              <div className="p-8 md:p-12">
                <p className="eyebrow text-amber">The only deal on this page</p>
                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
                  One Visit. Three Services. {site.offer.price}.
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-white/80">
                  Your furnace, your full duct system, and your dryer vent —
                  professionally cleaned in about 90 minutes by a licensed,
                  background-checked technician.
                </p>

                <ul className="mt-6 space-y-3 text-white/90">
                  <li className="flex items-start gap-3">
                    <FiCamera aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-amber" />
                    Before-and-after photos from inside your own system — proof, not promises
                  </li>
                  <li className="flex items-start gap-3">
                    <FiClock aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-amber" />
                    {site.offer.duration} — most homes booked within the week
                  </li>
                  <li className="flex items-start gap-3">
                    <FiCheck aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-amber" />
                    {site.offer.price} is the full price — no trip charges, no door-step add-ons
                  </li>
                </ul>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a href="#estimate" className="btn-primary">
                    Schedule My $199 Special
                    <FiArrowRight aria-hidden="true" />
                  </a>
                  <a href={site.phoneHref} className="btn-ghost-light">
                    <FiPhoneCall aria-hidden="true" />
                    Call Now
                  </a>
                </div>
              </div>

              {/* ── Right: the math ── */}
              <div className="border-t border-white/10 bg-pine-deep p-8 md:border-l md:border-t-0 md:p-12">
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white/60">
                  What this normally costs
                </h3>
                <ul className="mt-5 space-y-4">
                  {site.offer.includes.map((item) => (
                    <li
                      key={item.service}
                      className="flex items-center justify-between gap-4 border-b border-white/10 pb-4"
                    >
                      <span className="flex items-center gap-3 font-semibold">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/10">
                          <FiCheck aria-hidden="true" className="h-4 w-4 text-leaf" />
                        </span>
                        {item.service}
                      </span>
                      <span className="price-strike font-display">{item.solo}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex items-baseline justify-between">
                  <span className="font-display font-bold text-white/70">
                    Booked separately
                  </span>
                  <span className="price-strike font-display text-xl">
                    {site.offer.separateValue}
                  </span>
                </div>
                <div className="mt-3 flex items-baseline justify-between rounded-xl bg-amber px-5 py-4 text-pine-deep">
                  <span className="font-display text-lg font-extrabold">
                    Your price today
                  </span>
                  <span className="font-display text-3xl font-extrabold">
                    {site.offer.price}
                  </span>
                </div>
                <p className="mt-4 text-sm text-white/60">
                  Standard single-family homes. Unusual ductwork? You&rsquo;ll
                  get an exact price before we start — decline anytime, no
                  obligation.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
