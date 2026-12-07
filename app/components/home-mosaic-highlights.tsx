import Link from "next/link";

const tiles = {
  large: {
    src: "/assets/images/card-precision-machining.jpg",
    alt: "Lathe turning a precision steel shaft",
    caption: "Turning and milling cells running production parts",
  },
  stack: [
    {
      src: "/assets/images/card-metal-fabrication.jpg",
      alt: "Close-up of fabrication sparks",
    },
    {
      src: "/assets/images/card-engineering-cad.jpg",
      alt: "Engineer inspecting a machined part",
    },
  ],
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
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
          On the Floor
        </p>
        <h2
          id="home-gallery-heading"
          className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-slate-900"
        >
          Process and Featured Highlights
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-slate-600">
          A look inside the shop: turning, milling, inspection, and assembly
          under one roof.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Large 3:2 feature tile */}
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
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-5">
              <p className="text-sm font-semibold text-white">
                {tiles.large.caption}
              </p>
            </div>
          </article>

          {/* Two stacked smaller tiles */}
          <div className="grid grid-cols-1 gap-4 md:col-span-3">
            {tiles.stack.map((tile) => (
              <article
                key={tile.src}
                className="overflow-hidden rounded-xl border border-[#cbd5e1]"
              >
                <div className="aspect-[3/2] w-full">
                  <img
                    src={tile.src}
                    alt={tile.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition-opacity duration-200 hover:opacity-90"
                  />
                </div>
              </article>
            ))}
          </div>

          {/* Tall 3:4 tile */}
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

        <div className="mt-8 border-t border-[#e2e8f0] pt-6">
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
