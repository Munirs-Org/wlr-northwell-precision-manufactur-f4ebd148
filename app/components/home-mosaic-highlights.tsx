import Link from "next/link";

const tiles = {
  large: {
    tone: "from-[#1e3a5f] via-[#27496d] to-[#0f172a]",
    label: "Precision machining",
    alt: "Lathe turning a precision steel shaft",
    caption: "Turning and milling cells",
  },
  stack: [
    {
      tone: "from-[#334155] via-[#475569] to-[#1e293b]",
      label: "Metal fabrication",
      alt: "Close-up of fabrication sparks",
    },
    {
      tone: "from-[#1d4ed8] via-[#1e40af] to-[#172554]",
      label: "Engineering and CAD",
      alt: "Engineer inspecting a machined part",
    },
  ],
  tall: {
    tone: "from-[#0f172a] via-[#1e293b] to-[#334155]",
    label: "Production machining",
    alt: "Vertical milling machine cutting metal",
  },
};

export default function HomeMosaicHighlights() {
  return (
    <section
      id="home-gallery"
      aria-labelledby="home-gallery-heading"
      className="wlr-bg-editorial-rules w-full bg-[#f8fafc] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
            On the Floor
          </p>
          <h2
            id="home-gallery-heading"
            className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-slate-900"
          >
            Process and Featured Highlights
          </h2>
          <p className="mt-4 text-sm text-slate-600">
            A look inside the shop: turning, milling, inspection, and assembly
            under one roof.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Large 3:2 feature tile, caption overlay bottom-left */}
          <article className="relative overflow-hidden rounded-xl border border-[#cbd5e1] md:col-span-6">
            <div className="aspect-[3/2] w-full">
              <div
                role="img"
                aria-label={tiles.large.alt}
                className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${tiles.large.tone}`}
              >
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
                  {tiles.large.label}
                </span>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f172a]/80 via-[#0f172a]/30 to-transparent p-5">
              <p className="text-sm font-semibold text-white">
                {tiles.large.caption}
              </p>
            </div>
          </article>

          {/* Two stacked smaller tiles, center */}
          <div className="grid grid-cols-1 gap-4 md:col-span-3 md:grid-rows-2">
            {tiles.stack.map((tile) => (
              <article
                key={tile.label}
                className="overflow-hidden rounded-xl border border-[#cbd5e1]"
              >
                <div className="aspect-[3/2] h-full w-full md:aspect-auto">
                  <div
                    role="img"
                    aria-label={tile.alt}
                    className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${tile.tone}`}
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                      {tile.label}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Tall 3:4 image, right */}
          <article className="overflow-hidden rounded-xl border border-[#cbd5e1] md:col-span-3">
            <div className="aspect-[3/4] w-full">
              <div
                role="img"
                aria-label={tiles.tall.alt}
                className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${tiles.tall.tone}`}
              >
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                  {tiles.tall.label}
                </span>
              </div>
            </div>
          </article>
        </div>

        <div className="mt-8 border-t border-[#cbd5e1] pt-8">
          <Link
            href="/service-areas"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            See Our Service Areas
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
