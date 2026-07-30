import type { IconType } from "react-icons";
import { FiZap, FiDroplet, FiRefreshCw, FiArrowRight, FiPhoneCall } from "react-icons/fi";
import { BsSnow, BsFire, BsFan } from "react-icons/bs";
import { PiTShirt, PiThermometerHot } from "react-icons/pi";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { services } from "@/lib/content";
import { site } from "@/lib/site";

const icons: Record<string, IconType> = {
  snow: BsSnow,
  flame: BsFire,
  heat: PiThermometerHot,
  cycle: FiRefreshCw,
  duct: BsFan,
  shirt: PiTShirt,
  drop: FiDroplet,
  bolt: FiZap,
};

/**
 * SERVICES — the three $199-special services lead with an "Included"
 * badge; repairs/installs follow as secondary paths. Emergency card
 * routes to the phone (emergency visitors call, they don't fill forms).
 */
export default function Services() {
  return (
    <section id="services" className="bg-cloud">
      <div className="mx-auto max-w-page px-4 py-16 md:px-6 md:py-24">
        <SectionHeading
          eyebrow="Cleaning · Repairs · Air Quality"
          title="Start With the Special. Stay for Everything Else."
          sub="The three services in the $199 bundle lead the list — but every HVAC problem in your home has a licensed technician behind it."
        />

        <Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => {
              const Icon = icons[s.icon];
              const emergency = s.id === "emergency";
              const special = "special" in s && s.special;
              return (
                <article
                  key={s.id}
                  className={`group relative flex h-full flex-col rounded-card border p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-lift ${
                    emergency
                      ? "border-amber/30 bg-pine text-white"
                      : special
                        ? "border-leaf/40 bg-white ring-1 ring-leaf/20"
                        : "border-slate-100 bg-white"
                  }`}
                >
                  {special && (
                    <span className="absolute -top-3 left-5 rounded-full bg-amber px-3 py-1 font-display text-[11px] font-extrabold uppercase tracking-wider text-pine-deep">
                      In the $199 Special
                    </span>
                  )}
                  <span
                    className={`grid h-12 w-12 place-items-center rounded-xl ${
                      emergency ? "bg-white/10 text-amber" : "bg-leaf-soft text-leaf-dark"
                    }`}
                  >
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <h3 className={`mt-4 font-display text-lg font-bold ${emergency ? "text-white" : "text-pine"}`}>
                    {s.title}
                  </h3>
                  <p className={`mt-2 flex-1 text-sm leading-relaxed ${emergency ? "text-white/75" : "text-slate-600"}`}>
                    {s.desc}
                  </p>
                  {emergency ? (
                    <a
                      href={site.phoneHref}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-amber transition-colors hover:text-white"
                    >
                      <FiPhoneCall aria-hidden="true" className="h-4 w-4" />
                      Call now — we&rsquo;re awake
                    </a>
                  ) : (
                    <a
                      href="#estimate"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-leaf-dark transition-colors hover:text-pine"
                    >
                      {special ? "Book the $199 Special" : "Get my free estimate"}
                      <FiArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      />
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
