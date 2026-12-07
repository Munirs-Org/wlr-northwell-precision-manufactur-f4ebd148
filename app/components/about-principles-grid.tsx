import { Ruler, ShieldCheck, CalendarClock, DraftingCompass } from "lucide-react";

const principles = [
  {
    icon: Ruler,
    title: "Uncompromising precision",
    support: "Tight-tolerance machining on every run, from prototype to production.",
  },
  {
    icon: ShieldCheck,
    title: "Quality assurance",
    support: "Verified inspection from first article to final shipment.",
  },
  {
    icon: CalendarClock,
    title: "Timely delivery",
    support: "Production schedules built around your launch dates.",
  },
  {
    icon: DraftingCompass,
    title: "Technical expertise",
    support: "Engineers review every drawing before a chip is cut.",
  },
];

export default function AboutPrinciplesGrid() {
  return (
    <section
      id="about-features"
      aria-labelledby="about-features-heading"
      className="wlr-bg-dots w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
            Craft Standards
          </p>
          <h2
            id="about-features-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-4xl"
          >
            Core principles behind every component
          </h2>
        </div>

        <div className="mt-12 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {principles.map((item) => (
            <article
              key={item.title}
              className="group min-w-0 rounded-xl border border-white/10 bg-white/[0.04] p-6 transition-transform duration-200 hover:-translate-y-1 hover:border-blue-500/60 md:p-8"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#1d4ed8] text-white"
              >
                <item.icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                {item.support}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
