import { FiCheck, FiArrowRight } from "react-icons/fi";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { processSteps } from "@/lib/content";

export function Process() {
  return (
    <section id="process" className="bg-white">
      <div className="mx-auto max-w-page px-4 py-16 md:px-6 md:py-24">
        <SectionHeading
          eyebrow="Simple by design"
          title="Fixed in Three Easy Steps"
          sub="From your first call to a comfortable home — usually within the same day."
        />

        <Reveal>
          <ol className="grid gap-6 md:grid-cols-3">
            {processSteps.map((p) => (
              <li key={p.step} className="relative h-full rounded-card border border-slate-100 bg-cloud p-8">
                <span aria-hidden="true" className="font-display text-5xl font-extrabold text-leaf/25">
                  {p.step}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-pine">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.desc}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

const financingPoints = [
  "New systems from ~$89/month (OAC)",
  "Soft-pull pre-qualification — no hit to your credit score",
  "Decisions in minutes, not days",
  "0% promotional options on qualifying installations",
  "Plans for a wide range of credit situations",
];

export function Financing() {
  return (
    <section id="financing" className="bg-cloud">
      <div className="mx-auto max-w-page px-4 py-16 md:px-6 md:py-24">
        <div className="grid items-center gap-10 rounded-card bg-white p-8 shadow-card md:grid-cols-2 md:p-12">
          <Reveal>
            <div>
              <p className="eyebrow text-leaf-dark">Comfort shouldn&rsquo;t wait for savings</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-pine md:text-4xl">
                A New System for About the Cost of a Streaming Bundle
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                A failed furnace never waits for a convenient month. Financing
                turns a five-figure surprise into a predictable monthly
                payment — approved before the technician leaves your driveway.
              </p>
              <a href="#estimate" className="btn-primary mt-8">
                Get My Free Estimate
                <FiArrowRight aria-hidden="true" />
              </a>
              <p className="mt-3 text-xs text-slate-500">
                On approved credit. Exact terms provided in writing with your free estimate.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="space-y-4">
              {financingPoints.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-leaf-soft">
                    <FiCheck aria-hidden="true" className="h-4 w-4 text-leaf-dark" />
                  </span>
                  <span className="text-slate-700">{f}</span>
                </li>
              ))}
              <li className="rounded-xl bg-pine p-5 text-white">
                <p className="text-[11px] font-bold uppercase tracking-wider text-white/60">
                  Example payment
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold">
                  $89<span className="text-base font-bold text-white/70">/mo</span>
                </p>
                <p className="mt-1 text-sm text-white/70">
                  High-efficiency heat pump system, 120 months OAC — quoted
                  exactly for your home during your free estimate.
                </p>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
