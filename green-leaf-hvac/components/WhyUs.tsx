import type { IconType } from "react-icons";
import {
  FiClock,
  FiTag,
  FiCamera,
  FiShield,
  FiAlertCircle,
  FiPhoneCall,
} from "react-icons/fi";
import { HiOutlineBadgeCheck } from "react-icons/hi";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { whyUs } from "@/lib/content";
import { site } from "@/lib/site";

const icons: Record<string, IconType> = {
  clock: FiClock,
  badge: HiOutlineBadgeCheck,
  tag: FiTag,
  camera: FiCamera,
  shield: FiShield,
  siren: FiAlertCircle,
};

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-pine text-white">
      <div className="mx-auto max-w-page px-4 py-16 md:px-6 md:py-24">
        <SectionHeading
          light
          eyebrow="The Green Leaf difference"
          title="Why 12,000+ Homeowners Trust Us"
          sub="Handing someone your keys — and a possible five-figure decision — should feel easy. Here's how we've earned it."
        />

        <Reveal>
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.map((w) => {
              const Icon = icons[w.icon];
              return (
                <div key={w.title} className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/10 text-leaf">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold">{w.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                      {w.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-col items-center gap-3 text-center">
            <a href={site.phoneHref} className="btn-primary text-lg">
              <FiPhoneCall aria-hidden="true" />
              Talk to a Real Person — {site.phone}
            </a>
            <p className="text-sm text-white/60">
              No phone trees. No &ldquo;we&rsquo;ll call you back tomorrow.&rdquo; A live dispatcher, 24/7.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
