import { FiArrowRight } from "react-icons/fi";
import { site } from "@/lib/site";

/**
 * OFFER BAR — slim announcement strip above the header. One line,
 * one link, restating the single offer for visitors who scroll past
 * the hero or arrive mid-page from an anchor link.
 */
export default function OfferBar() {
  return (
    <a
      href="#estimate"
      className="group block bg-pine-deep px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-pine"
    >
      <span className="text-amber">Limited-time:</span>{" "}
      {site.offer.price} Complete Home HVAC Cleaning — Furnace + Ducts + Dryer
      Vent{" "}
      <span className="inline-flex items-center gap-1 font-bold text-amber">
        Book now
        <FiArrowRight
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
        />
      </span>
    </a>
  );
}
