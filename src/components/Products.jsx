import { useState } from 'react'
import products from '../data/products'
import { SectionHeading } from './About'
import Tilt from './fx/Tilt'
import Reveal from './fx/Reveal'

export default function Products() {
  const [zoomed, setZoomed] = useState(null) // product whose image is enlarged

  return (
    <section id="products" className="py-24 bg-gradient-to-b from-slate-50 to-sky-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            kicker="Our Products"
            title="Medicines You Can Trust"
            subtitle="Every Curova product is manufactured in WHO-GMP certified facilities and quality-tested batch after batch. Click any image to view it full size."
          />
        </Reveal>

        <div className="mt-16 grid gap-10 md:grid-cols-2 xl:grid-cols-3 perspective-1200">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 120}>
              <Tilt max={8} className="h-full rounded-3xl">
                <article id={p.id} className="group relative flex h-full flex-col rounded-3xl bg-white shadow-md hover:shadow-2xl border border-slate-100 overflow-hidden transition-shadow duration-300 scroll-mt-24">
                  <span className="card-shine z-10" />

                  {/* Image */}
                  <button
                    type="button"
                    onClick={() => setZoomed(p)}
                    className="relative block w-full bg-white cursor-zoom-in"
                    title="Click to enlarge"
                  >
                    <img
                      src={p.image}
                      alt={`${p.name} — ${p.composition}`}
                      className="w-full aspect-[3/2] object-contain p-3 transition-transform duration-300 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-sky-700/90 px-3 py-1 text-xs font-black uppercase tracking-wider text-white shadow">
                      {p.category}
                    </span>
                  </button>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-6 border-t border-slate-100">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-2xl font-black text-slate-900">{p.name}</h3>
                      <span className="shrink-0 rounded-xl bg-orange-100 px-3 py-1.5 text-sm font-black text-orange-700">
                        {p.price}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-sky-700">{p.tagline}</p>

                    <dl className="mt-4 space-y-3 text-sm">
                      <div>
                        <dt className="font-black uppercase tracking-wider text-slate-400 text-xs">Composition</dt>
                        <dd className="mt-1 text-slate-700 leading-relaxed">{p.composition}</dd>
                      </div>
                      <div>
                        <dt className="font-black uppercase tracking-wider text-slate-400 text-xs">Pack</dt>
                        <dd className="mt-1 text-slate-700">{p.pack}</dd>
                      </div>
                    </dl>

                    <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex gap-2">
                          <svg className="h-5 w-5 shrink-0 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          {h}
                        </li>
                      ))}
                    </ul>

                    <a
                      href="#contact"
                      className="mt-auto pt-6 inline-flex"
                    >
                      <span className="w-full inline-flex justify-center rounded-full bg-gradient-to-r from-sky-600 to-blue-700 px-6 py-2.5 text-sm font-bold text-white shadow shadow-sky-600/30 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all">
                        Enquire About {p.name}
                      </span>
                    </a>
                  </div>
                </article>
              </Tilt>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-slate-500">
          Prices shown are indicative MRPs — please <a href="#contact" className="font-bold text-sky-700 underline">contact us</a> for
          the latest trade price list. All products to be used as directed by a registered medical practitioner.
        </p>
      </div>

      {/* Lightbox */}
      {zoomed && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/80 p-4 backdrop-blur-sm"
          onClick={() => setZoomed(null)}
        >
          <div className="relative max-h-[90vh] max-w-5xl">
            <img
              src={zoomed.image}
              alt={zoomed.name}
              className="max-h-[85vh] w-auto rounded-2xl bg-white object-contain shadow-2xl"
            />
            <button
              type="button"
              onClick={() => setZoomed(null)}
              className="absolute -top-3 -right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-lg hover:bg-orange-500 hover:text-white transition-colors"
              aria-label="Close"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
