import Image from "next/image";
import { FiStar } from "react-icons/fi";
import Reveal from "./Reveal";
import { site } from "@/lib/site";

/**
 * SOCIAL PROOF — stats bar + before/after strip.
 * Sits immediately after the hero so paid visitors hit proof within
 * one scroll. Numbers are pulled from lib/site.ts (keep them honest).
 *
 * IMAGES: replace /public/before-duct.jpg and /public/after-duct.jpg
 * with photos from your own jobs — 800×600, WebP, <80 KB each.
 */
const stats = [
  { value: `${(site.jobsCompleted / 1000).toFixed(1)}k+`, label: "Jobs completed" },
  { value: `${site.yearsInBusiness}`, label: "Years in business" },
  { value: site.avgResponse, label: "Average response" },
  { value: `${site.rating}★`, label: `${site.reviewCount}+ Google reviews` },
];

export default function SocialProof() {
  return (
    <section aria-label="Ratings and results" className="bg-white">
      <div className="mx-auto max-w-page px-4 py-16 md:px-6 md:py-20">
        {/* Google rating line */}
        <Reveal>
          <div className="flex flex-col items-center gap-2 text-center">
            <div className="flex items-center gap-1" aria-label={`Rated ${site.rating} out of 5 stars`}>
              {[...Array(5)].map((_, i) => (
                <FiStar key={i} aria-hidden="true" className="h-6 w-6 fill-amber text-amber" />
              ))}
            </div>
            <p className="text-lg text-slate-700">
              <strong className="font-display text-pine">{site.rating} out of 5</strong> from{" "}
              {site.reviewCount}+ verified Google reviews across greater Seattle
            </p>
          </div>
        </Reveal>

        {/* Stats */}
        <Reveal delay={0.1}>
          <dl className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-card border border-slate-100 bg-cloud p-6 text-center"
              >
                <dd className="font-display text-3xl font-extrabold text-pine">{s.value}</dd>
                <dt className="mt-1 text-sm text-slate-600">{s.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Before / After */}
        <Reveal delay={0.15}>
          <div className="mx-auto mt-14 max-w-4xl">
            <p className="eyebrow w-full justify-center text-leaf-dark">Real ducts, real Seattle homes — cleaned under this special</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <figure className="overflow-hidden rounded-card shadow-card">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/before-duct.jpg"
                    alt="Air duct clogged with dust and debris before professional cleaning"
                    fill
                    loading="lazy"
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="bg-pine px-4 py-2.5 text-center text-sm font-bold uppercase tracking-wider text-white">
                  Before
                </figcaption>
              </figure>
              <figure className="overflow-hidden rounded-card shadow-card">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/after-duct.jpg"
                    alt="The same air duct spotless after Green Leaf negative-pressure cleaning"
                    fill
                    loading="lazy"
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="bg-leaf px-4 py-2.5 text-center text-sm font-bold uppercase tracking-wider text-white">
                  After
                </figcaption>
              </figure>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
