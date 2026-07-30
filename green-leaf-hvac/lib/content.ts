/**
 * All marketing copy lives here — components stay purely structural.
 * The page sells ONE thing: the $199 Complete Home HVAC Cleaning
 * Special. Repairs and installs remain as secondary paths.
 */

export const services = [
  {
    id: "duct-cleaning",
    icon: "duct",
    title: "Air Duct Cleaning",
    special: true,
    desc: "If you can't remember your last duct cleaning, your air can. Full-system negative-pressure cleaning with before-and-after photos of your own ducts.",
  },
  {
    id: "furnace-cleaning",
    icon: "flame",
    title: "Furnace Cleaning",
    special: true,
    desc: "A dirty furnace works harder, costs more to run, and fails sooner. A full cleaning and inspection keeps it safe, efficient, and ready for a Seattle winter.",
  },
  {
    id: "dryer-vent",
    icon: "shirt",
    title: "Dryer Vent Cleaning",
    special: true,
    desc: "Clogged dryer vents cause thousands of house fires a year. A 45-minute cleaning protects your home and cuts drying time nearly in half.",
  },
  {
    id: "ac-repair",
    icon: "snow",
    title: "AC Repair",
    desc: "House hitting 85° and climbing? We diagnose most cooling failures in one visit and carry the parts to fix the common ones on the spot.",
  },
  {
    id: "heating-repair",
    icon: "heat",
    title: "Heating & Furnace Repair",
    desc: "No heat in January isn't an inconvenience — it's an emergency. Same-day furnace diagnostics with upfront, written pricing before we touch a thing.",
  },
  {
    id: "heat-pumps",
    icon: "cycle",
    title: "Heat Pump Service",
    desc: "Puget Sound runs on heat pumps. We repair, tune, and install all major brands — and we'll tell you honestly whether yours is worth saving.",
  },
  {
    id: "water-heater",
    icon: "drop",
    title: "Water Heater Installation",
    desc: "Tank or tankless, we install it right the first time — permitted, code-compliant, and usually done the same week you call.",
  },
  {
    id: "emergency",
    icon: "bolt",
    title: "24/7 Emergency HVAC",
    desc: "Furnace dead at midnight? A live dispatcher answers, and a licensed tech calls you back fast — nights, weekends, and holidays included.",
  },
] as const;

export const whyUs = [
  {
    icon: "clock",
    title: "Same-Day Availability",
    desc: "Call before noon and we can usually fit your cleaning or repair in the same day. Average response: under 2 hours.",
  },
  {
    icon: "badge",
    title: "Licensed & Background-Checked Techs",
    desc: "Every technician is WA-licensed, insured, drug-tested, and background-checked. You'll get their name and photo before they arrive.",
  },
  {
    icon: "tag",
    title: "The Price Is the Price",
    desc: "$199 means $199 — no arrival fees, no 'while we're here' surcharges, no bait-and-switch. Every job is priced in writing before work begins.",
  },
  {
    icon: "camera",
    title: "Proof, Not Promises",
    desc: "You'll see before-and-after photos from inside your own ducts and furnace — so you know exactly what you paid for.",
  },
  {
    icon: "shield",
    title: "Satisfaction Guaranteed",
    desc: "If you're not happy with your cleaning, we come back and make it right — free. Repairs carry a full 1-year guarantee.",
  },
  {
    icon: "siren",
    title: "True 24/7 Emergency Line",
    desc: "Not an answering service that 'takes a message.' A real dispatcher, a real tech, a real fix — any hour.",
  },
] as const;

export const processSteps = [
  {
    step: "1",
    title: "Book Your Slot",
    desc: "Call or use the 60-second form. We'll confirm a same-week arrival window — often same-day.",
  },
  {
    step: "2",
    title: "One 90-Minute Visit",
    desc: "A licensed tech cleans your furnace, full duct system, and dryer vent in a single appointment — shoe covers on, mess contained.",
  },
  {
    step: "3",
    title: "See the Proof",
    desc: "Before-and-after photos from inside your own system, a safety checklist, and honest answers. $199, done.",
  },
] as const;

export const testimonials = [
  {
    name: "Gary M.",
    area: "Bremerton",
    text: "Booked the $199 special after years of putting it off. The tech showed me before-and-after photos inside my own ducts — honestly a little horrifying, but the difference in air quality was immediate. Furnace, ducts, and dryer vent in one visit, exactly the price quoted.",
  },
  {
    name: "Melissa R.",
    area: "Ballard",
    text: "Our furnace died on the coldest night of the year. They picked up at 11 PM, had a tech here by 7 AM, and the price matched the quote to the dollar. I've never had a contractor experience this smooth.",
  },
  {
    name: "Priya S.",
    area: "Shoreline",
    text: "Scheduled the whole-home cleaning before listing our house. The crew was on time, kept everything spotless, and the photo report made a great addition to our inspection documents. Zero upsell pressure.",
  },
  {
    name: "David & Anh T.",
    area: "West Seattle",
    text: "Three companies quoted our heat pump replacement. Green Leaf was the only one that measured the house, explained the sizing, and didn't try to upsell us. Install crew was in and out in a day and the house has never been this comfortable.",
  },
  {
    name: "James K.",
    area: "Silverdale",
    text: "Our dryer was taking two full cycles per load. Turned out the vent was almost completely blocked — the tech pulled out a grocery bag's worth of lint. Drying time back to normal that same afternoon, and the whole visit was covered by the special.",
  },
] as const;

export const faqs = [
  {
    q: "What's included in the $199 Complete Home Cleaning Special?",
    a: "Three full services in one visit: a complete furnace cleaning and safety inspection, whole-home air duct cleaning with negative-pressure equipment, and a full dryer vent cleaning. Booked separately these run about $417 — the special bundles them for $199.",
  },
  {
    q: "Is $199 really the full price, or are there hidden fees?",
    a: "$199 is the complete price for a standard single-family home — no trip charges, no equipment fees, no surprise add-ons at the door. If your home has unusual ductwork that changes the scope, we tell you the exact price before any work begins, and you can decline with zero obligation.",
  },
  {
    q: "How long does the cleaning visit take?",
    a: "Plan for about 90 minutes for an average home. The technician cleans your furnace, your full duct system, and your dryer vent in a single appointment, then walks you through before-and-after photos from inside your own system.",
  },
  {
    q: "How often should air ducts be cleaned?",
    a: "Most homes benefit from professional duct cleaning every 3–5 years — sooner if you have pets, allergies, recent remodeling dust, or visible debris at the registers. If you can't remember your last cleaning, that's usually the sign.",
  },
  {
    q: "Why does my dryer take two cycles to dry clothes?",
    a: "That's the classic symptom of a clogged dryer vent, and it's also a fire hazard — lint-blocked vents cause thousands of house fires every year. Vent cleaning is included in the $199 special and typically restores normal drying times immediately.",
  },
  {
    q: "Does a dirty furnace really cost me money?",
    a: "Yes. Dust-caked burners and blowers force your furnace to run longer to reach the same temperature, raising your energy bill and wearing out parts early. A clean, tuned furnace runs more efficiently and is far less likely to fail mid-winter.",
  },
  {
    q: "How fast can you get to my home in Seattle?",
    a: "Most calls received before noon get same-day service, and our average response time is under 2 hours across Seattle, the Eastside, and Kitsap County. For no-heat and no-cooling emergencies, our 24/7 line dispatches the on-call technician immediately.",
  },
  {
    q: "My furnace won't turn on. Is that an emergency?",
    a: "In Pacific Northwest winters, yes — especially with children, elderly family members, or pipes at risk of freezing. Call our 24/7 line rather than waiting until morning. Many no-heat calls turn out to be ignitor, flame sensor, or thermostat issues we can resolve the same day.",
  },
  {
    q: "Should I repair my old system or replace it?",
    a: "A useful rule: if the repair cost multiplied by the system's age in years exceeds the price of a new system, replacement usually wins. Our technicians show you the math for your specific system and give you both options. We never push replacement when a repair genuinely makes sense.",
  },
  {
    q: "Do you offer financing for repairs or new systems?",
    a: "Yes. New heating and cooling systems start around $89/month with fast, soft-pull pre-qualification that most homeowners complete in minutes. The $199 cleaning special is simply paid at time of service.",
  },
  {
    q: "Are your technicians licensed and insured?",
    a: "Every technician is Washington State licensed, fully insured, drug-tested, and background-checked. We text you your technician's name and photo before arrival so you know exactly who is coming to your door.",
  },
  {
    q: "What areas do you serve?",
    a: "We serve Seattle and the greater Puget Sound region, including Ballard, West Seattle, Shoreline, Bellevue, Renton, Burien, Tacoma, and Kitsap County communities like Bremerton, Silverdale, Port Orchard, and Bainbridge Island.",
  },
] as const;
