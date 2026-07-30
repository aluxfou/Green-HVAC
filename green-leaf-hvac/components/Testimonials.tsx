"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiStar, FiChevronLeft, FiChevronRight, FiMapPin } from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import { testimonials } from "@/lib/content";

/**
 * TESTIMONIALS — manual slider (no autoplay), keyboard-operable,
 * crossfade only. Dot controls use aria-current instead of tab roles
 * (no tabpanel exists, so tab semantics would mislead screen readers).
 */
export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const count = testimonials.length;

  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i + dir + count) % count),
    [count]
  );

  const t = testimonials[index];

  return (
    <section id="reviews" className="bg-white">
      <div className="mx-auto max-w-page px-4 py-16 md:px-6 md:py-24">
        <SectionHeading
          eyebrow="In their words"
          title="What Your Neighbors Are Saying"
          sub="Every review below is from a verified customer inside our Seattle-area service map."
        />

        <div
          className="relative mx-auto max-w-3xl"
          role="group"
          aria-roledescription="carousel"
          aria-label="Customer testimonials"
        >
          <div className="rounded-card border border-slate-100 bg-cloud p-8 shadow-card md:p-12">
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={index}
                initial={reduce ? false : { opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: -16 }}
                transition={{ duration: 0.3 }}
                aria-live="polite"
              >
                <div className="flex gap-1" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} aria-hidden="true" className="h-5 w-5 fill-amber text-amber" />
                  ))}
                </div>
                <blockquote className="mt-5 text-lg leading-relaxed text-slate-700 md:text-xl">
                  &ldquo;{t.text}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid h-11 w-11 place-items-center rounded-full bg-pine font-display font-bold text-white"
                  >
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-display font-bold text-pine">{t.name}</span>
                    <span className="flex items-center gap-1 text-sm text-slate-500">
                      <FiMapPin aria-hidden="true" className="h-3.5 w-3.5" />
                      {t.area}
                    </span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="grid h-11 w-11 place-items-center rounded-full border-2 border-slate-300 text-pine transition-colors hover:border-pine"
            >
              <FiChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  aria-current={i === index}
                  aria-label={`Show testimonial ${i + 1} of ${count}`}
                  onClick={() => setIndex(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    i === index ? "w-7 bg-leaf-dark" : "w-2.5 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="grid h-11 w-11 place-items-center rounded-full border-2 border-slate-300 text-pine transition-colors hover:border-pine"
            >
              <FiChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
