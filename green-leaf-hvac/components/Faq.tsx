import { FiChevronDown } from "react-icons/fi";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { faqs } from "@/lib/content";
import { site } from "@/lib/site";

/**
 * FAQ — native <details>/<summary>: zero JS, keyboard accessible,
 * mirrors the FAQPage schema from the same source array.
 */
export default function Faq() {
  return (
    <section id="faq" className="bg-cloud">
      <div className="mx-auto max-w-page px-4 py-16 md:px-6 md:py-24">
        <SectionHeading
          eyebrow="Straight answers"
          title="HVAC Questions, Answered Honestly"
          sub="Don't see yours? Call us — real questions get real answers, free."
        />

        <Reveal>
          <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
            {faqs.map((f) => (
              <details key={f.q} className="group h-fit rounded-card border border-slate-100 bg-white p-6 shadow-card">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-display text-base font-bold text-pine">{f.q}</h3>
                  <FiChevronDown
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-leaf-dark transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="mt-10 text-center text-slate-600">
            Still deciding? Call{" "}
            <a href={site.phoneHref} className="font-display font-bold text-leaf-dark hover:text-pine">
              {site.phone}
            </a>{" "}
            — we&rsquo;ll tell you honestly whether you even need us.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
