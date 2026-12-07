import Link from "next/link";

const tiles = {
  large: {
    src: "/assets/images/card-precision-machining.jpg",
    alt: "Lathe turning a precision steel shaft",
    caption: "Turning and milling cells running production parts",
  },
  stackTop: {
    src: "/assets/images/card-metal-fabrication.jpg",
    alt: "Close-up of fabrication sparks",
  },
  stackBottom: {
    src: "/assets/images/card-engineering-cad.jpg",
    alt: "Engineer inspecting a machined part",
  },
  tall: {
    src: "/assets/images/card-production-machining.jpg",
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
        <div className="mb-10 max-w-2xl">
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

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Large 3:2 feature tile, left */}
          <article className="relative overflow-hidden rounded-xl border border-[#cbd5e1] md:col-span-6">
            <div className="aspect-[3/2] w-full">
              <img
                src={tiles.large.src}
                alt={tiles.large.alt}
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover transition-opacity duration-200 hover:opacity-90"
              />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#0f172a]/80 to-transparent" />
            <p className="absolute bottom-4 left-4 right-4 text-sm font-medium text-[#14161a]">
              {tiles.large.caption}
            </p>
          </article>

          {/* Two stacked smaller tiles, center */}
          <div className="grid grid-cols-1 gap-4 md:col-span-3">
            <article className="overflow-hidden rounded-xl border border-[#cbd5e1]">
              <div className="aspect-[4/3] w-full">
                <img
                  src={tiles.stackTop.src}
                  alt={tiles.stackTop.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover transition-opacity duration-200 hover:opacity-90"
                />
              </div>
            </article>
            <article className="overflow-hidden rounded-xl border border-[#cbd5e1]">
              <div className="aspect-[4/3] w-full">
                <img
                  src={tiles.stackBottom.src}
                  alt={tiles.stackBottom.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover transition-opacity duration-200 hover:opacity-90"
                />
              </div>
            </article>
          </div>

          {/* Tall 3:4 tile, right */}
          <article className="overflow-hidden rounded-xl border border-[#cbd5e1] md:col-span-3">
            <div className="aspect-[3/4] w-full">
              <img
                src={tiles.tall.src}
                alt={tiles.tall.alt}
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover transition-opacity duration-200 hover:opacity-90"
              />
            </div>
          </article>
        </div>

        <div className="mt-10 border-t border-[#cbd5e1] pt-8">
          <Link
            href="/service-areas"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
          >
            See Our Service Areas
          </Link>
        </div>
      </div>
    </section>
  );
}
