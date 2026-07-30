import { FiPhoneCall, FiCalendar, FiMail, FiClock, FiMapPin } from "react-icons/fi";
import { site } from "@/lib/site";

/**
 * STICKY CTA — mobile-first: a full-width two-button bar pinned to the
 * bottom (thumb zone) on phones; a floating call button on desktop.
 * Pure CSS positioning — no scroll listeners, no layout thrash.
 */
export function StickyCta() {
  return (
    <>
      {/* Mobile: bottom action bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-slate-200 bg-white/95 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        <a href={site.phoneHref} className="btn-primary !px-4 !py-3.5 !text-sm">
          <FiPhoneCall aria-hidden="true" className="h-4 w-4" />
          Call Now
        </a>
        <a href="#estimate" className="btn-secondary !px-4 !py-3.5 !text-sm">
          <FiCalendar aria-hidden="true" className="h-4 w-4" />
          $199 Special
        </a>
      </div>

      {/* Desktop: floating call pill */}
      <a
        href={site.phoneHref}
        className="fixed bottom-6 right-6 z-50 hidden items-center gap-2.5 rounded-full bg-leaf px-6 py-4 font-display font-bold text-white shadow-cta transition-all hover:bg-amber-hover hover:shadow-cta-hover md:inline-flex"
        aria-label={`Call ${site.name} at ${site.phone}`}
      >
        <FiPhoneCall aria-hidden="true" className="h-5 w-5" />
        {site.phone}
      </a>
    </>
  );
}

/**
 * FOOTER — NAP block (matches LocalBusiness schema exactly), hours,
 * service areas for local relevance, and legal links.
 */
export function Footer() {
  return (
    <footer className="bg-pine-deep pb-28 pt-16 text-white md:pb-16">
      <div className="mx-auto max-w-page px-4 md:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand + NAP */}
          <div className="md:col-span-2">
            <p className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 font-display text-lg font-extrabold"
              >
                G°
              </span>
              <span className="font-display text-lg font-bold">{site.name}</span>
            </p>
            <address className="mt-5 space-y-2.5 text-sm not-italic text-white/70">
              <p className="flex items-start gap-2.5">
                <FiMapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                {site.address.street}, {site.address.city}, {site.address.state}{" "}
                {site.address.zip}
              </p>
              <p className="flex items-center gap-2.5">
                <FiPhoneCall aria-hidden="true" className="h-4 w-4 shrink-0 text-leaf" />
                <a href={site.phoneHref} className="font-bold text-white hover:text-leaf transition-colors">
                  {site.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <FiMail aria-hidden="true" className="h-4 w-4 shrink-0 text-leaf" />
                <a href={`mailto:${site.email}`} className="hover:text-white transition-colors">
                  {site.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <FiClock aria-hidden="true" className="h-4 w-4 shrink-0 text-leaf" />
                {site.hours}
              </p>
            </address>
            <p className="mt-4 text-xs text-white/55">{site.license}</p>
          </div>

          {/* Service areas */}
          <div className="md:col-span-2">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white/60">
              Proudly Serving
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-white/70 sm:grid-cols-3">
              {site.serviceAreas.map((area) => (
                <li key={area}>{area}, WA</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/55 md:flex-row">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <nav aria-label="Legal">
            <ul className="flex gap-6">
              <li>
                <a href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
