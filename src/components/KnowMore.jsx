import { SectionHeading } from './About'
import Reveal from './fx/Reveal'
import Tilt from './fx/Tilt'

const features = [
  {
    title: 'WHO-GMP Certified Manufacturing',
    text: 'All our products are manufactured at WHO-GMP and ISO certified facilities, with every batch tested for purity, potency and safety. [Example: add manufacturing partner names/locations.]',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    ),
  },
  {
    title: 'Carefully Chosen Molecules',
    text: 'We launch only well-established, doctor-trusted molecules — from antibiotics like Cefuroxime to modern NDDS Vitamin-D3 nano shots — so prescribers always know what they are getting.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
    ),
  },
  {
    title: 'Affordable, Honest Pricing',
    text: 'Our promise is simple — quality medicine at a price patients can actually complete their treatment with. Transparent trade margins for our channel partners.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    ),
  },
  {
    title: 'Reliable Supply & Service',
    text: '[Example: Orders dispatched within 24–48 hours from our Guwahati warehouse, with dedicated support for stockists, distributors and retail chemists.]',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    ),
  },
]

export default function KnowMore() {
  return (
    <section id="know-more" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            kicker="Know More"
            title="Why Doctors & Partners Choose Curova"
            subtitle="More than a product list — a commitment to quality, ethics and dependable service at every step of the supply chain."
          />
        </Reveal>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 perspective-1200">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 2) * 120}>
              <Tilt max={7} className="h-full rounded-3xl">
                <div className="relative flex h-full gap-5 rounded-3xl border border-slate-100 bg-gradient-to-br from-white to-sky-50/60 p-7 shadow-sm hover:shadow-xl transition-shadow overflow-hidden">
                  <span className="card-shine" />
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600 to-blue-700 text-white shadow-lg shadow-sky-600/30">
                    <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      {f.icon}
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900">{f.title}</h3>
                    <p className="mt-2 text-slate-600 leading-relaxed text-sm">{f.text}</p>
                  </div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>

        {/* Quality banner */}
        <Reveal className="mt-14 rounded-3xl bg-gradient-to-r from-orange-500 to-amber-500 p-8 sm:p-10 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl shadow-orange-500/20">
          <div>
            <h3 className="text-2xl font-black">Want our complete product catalogue & price list?</h3>
            <p className="mt-1 text-orange-50 font-medium">
              We'll send you the latest visual aid, MRP list and trade scheme within one working day.
            </p>
          </div>
          <a
            href="#contact"
            className="shrink-0 rounded-full bg-white px-8 py-3.5 font-black text-orange-600 shadow hover:scale-105 transition-transform"
          >
            Request Catalogue
          </a>
        </Reveal>
      </div>
    </section>
  )
}
