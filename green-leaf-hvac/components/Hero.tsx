import Image from "next/image";
import { FiPhoneCall, FiArrowRight, FiStar, FiCheck, FiClock } from "react-icons/fi";
import { HiOutlineBadgeCheck, HiOutlineShieldCheck } from "react-icons/hi";
import { site } from "@/lib/site";

/**
 * HERO — server component, offer-led. Entrance animation is pure CSS
 * (.stagger), keeping framer-motion off the LCP critical path.
 *
 * IMAGE: /public/hero-tech.jpg — 1600×2000 (4:5), AVIF/WebP, <180 KB.
 * Ideal shot: your technician cleaning a duct or furnace, not stock.
 */
export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-pine text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_85%_10%,rgba(245,165,36,0.14),transparent_60%)]"
      />

      <div className="relative mx-auto grid max-w-page items-center gap-12 px-4 pb-16 pt-12 md:grid-cols-[1.1fr_0.9fr] md:px-6 md:pb-24 md:pt-16">
        {/* ── Copy column ── */}
        <div className="stagger">
          {/* Urgency pill — honest scarcity */}
          <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 py-1.5 pl-3 pr-4 text-sm font-semibold text-white/90">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber" />
            </span>
            Limited-time offer · Cleaning slots fill fast each week
          </p>

          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            Whole-Home HVAC Cleaning
            <span className="mt-3 block text-amber">
              Furnace + Ducts + Dryer Vent — {site.offer.price}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            Cleaner air, a safer home, and lower energy bills — in one
            90-minute visit from a licensed technician. Booked separately,
            these three services run about {site.offer.separateValue}.
          </p>

          {/* Includes checklist */}
          <ul className="mt-5 flex max-w-xl flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-white/90">
            {site.offer.includes.map((item) => (
              <li key={item.service} className="flex items-center gap-1.5">
                <FiCheck aria-hidden="true" className="h-4 w-4 text-amber" />
                {item.service}
              </li>
            ))}
          </ul>

          {/* Dual CTA */}
          <div className="flex flex-col gap-3 pt-8 sm:flex-row sm:items-center">
            <a href="#estimate" className="btn-primary text-lg">
              Schedule My $199 Special
              <FiArrowRight aria-hidden="true" />
            </a>
            <a href={site.phoneHref} className="btn-ghost-light text-lg">
              <FiPhoneCall aria-hidden="true" />
              {site.phone}
            </a>
          </div>
          <p className="pt-3 text-sm text-white/60">
            Book before this week&rsquo;s appointments fill up · Repairs &amp;
            emergencies welcome too
          </p>

          {/* Trust badges */}
          <ul className="mt-8 grid max-w-xl grid-cols-2 gap-x-6 gap-y-4 border-t border-white/10 pt-8 text-sm sm:grid-cols-4">
            <li className="flex items-center gap-2">
              <HiOutlineBadgeCheck aria-hidden="true" className="h-5 w-5 shrink-0 text-leaf" />
              <span>
                <strong className="font-display">Licensed</strong>
                <span className="block text-white/60">WA State</span>
              </span>
            </li>
            <li className="flex items-center gap-2">
              <HiOutlineShieldCheck aria-hidden="true" className="h-5 w-5 shrink-0 text-leaf" />
              <span>
                <strong className="font-display">Insured</strong>
                <span className="block text-white/60">&amp; bonded</span>
              </span>
            </li>
            <li className="flex items-center gap-2">
              <FiStar aria-hidden="true" className="h-5 w-5 shrink-0 fill-amber text-amber" />
              <span>
                <strong className="font-display">{site.rating}★ rated</strong>
                <span className="block text-white/60">{site.reviewCount}+ reviews</span>
              </span>
            </li>
            <li className="flex items-center gap-2">
              <FiClock aria-hidden="true" className="h-5 w-5 shrink-0 text-leaf" />
              <span>
                <strong className="font-display">Same-day</strong>
                <span className="block text-white/60">availability</span>
              </span>
            </li>
          </ul>
        </div>

        {/* ── Image column ── */}
        <div className="relative hidden animate-scale-in md:block">
          <div className="relative aspect-[4/5] overflow-hidden rounded-card shadow-2xl ring-1 ring-white/10">
            <Image
              src="/hero-tech.jpg"
              alt="Licensed Green Leaf HVAC technician performing air duct cleaning at a Seattle home"
              fill
              priority
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>

          {/* Floating offer chip */}
          <div className="absolute -bottom-5 -left-6 rounded-2xl bg-white p-4 shadow-lift">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Complete cleaning special
            </p>
            <p className="font-display text-2xl font-extrabold text-pine">
              {site.offer.price}
              <span className="ml-2 text-sm font-bold text-slate-400 line-through">
                {site.offer.separateValue}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
