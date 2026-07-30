import { FiPhoneCall } from "react-icons/fi";
import { HiOutlineBadgeCheck } from "react-icons/hi";
import { site } from "@/lib/site";

/**
 * Slim sticky header — brand + phone only. No nav: nothing leaks
 * paid visitors away from the conversion path.
 */
export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex max-w-page items-center justify-between gap-3 px-4 py-3 md:px-6">
        <a href="#top" className="flex items-center gap-2.5" aria-label={`${site.name} — back to top`}>
          <span
            aria-hidden="true"
            className="grid h-10 w-10 place-items-center rounded-xl bg-pine font-display text-lg font-extrabold text-white"
          >
            G°
          </span>
          <span className="hidden font-display text-lg font-bold leading-tight text-pine sm:block">
            Green Leaf
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              HVAC
            </span>
          </span>
        </a>

        <p className="hidden items-center gap-1.5 text-sm text-slate-600 lg:flex">
          <HiOutlineBadgeCheck className="h-5 w-5 text-leaf-dark" aria-hidden="true" />
          Licensed &amp; Insured · {site.license}
        </p>

        <div className="flex items-center gap-3">
          <div className="hidden text-right md:block">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Same-day service
            </p>
            <p className="font-display text-sm font-bold text-pine">
              {site.hours.split("·")[0]}
            </p>
          </div>
          <a
            href={site.phoneHref}
            className="btn-primary !px-4 !py-3 !text-sm sm:!px-5 md:!text-base"
            aria-label={`Call ${site.name} at ${site.phone}`}
          >
            <FiPhoneCall aria-hidden="true" className="h-4 w-4" />
            <span className="sm:hidden">Call Now</span>
            <span className="hidden sm:inline">{site.phone}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
