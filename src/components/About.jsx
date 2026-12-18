// ============================================================
// ABOUT US — everything between [ ] is EXAMPLE TEXT.
// Replace founder names, year, city and the story with real details.
// ============================================================

import Reveal from './fx/Reveal'

const milestones = [
  {
    year: '2023', // EDIT: year the company was founded
    title: 'The Beginning',
    text: '[Example: Curova Pharma was founded in Guwahati, Assam by Mr. Swarup Kumar Saha and Mr. (Co-founder Name), two professionals who saw patients in the North-East paying too much for everyday medicines.]',
  },
  {
    year: '2024', // EDIT
    title: 'First Products Launched',
    text: '[Example: Launched our first range — Axsova-500, Curovaz-D and Curo-D3 — through WHO-GMP certified manufacturing partners, reaching 200+ pharmacies in the first year.]',
  },
  {
    year: '2025', // EDIT
    title: 'Growing the Family',
    text: '[Example: Expanded into nutraceuticals and anti-allergics with Cuva 15g, Cuva-D3 Nano Shots and Mont-Lvz, and built a field force of 25+ medical representatives.]',
  },
  {
    year: 'Today',
    title: 'Trusted Across the Region',
    text: '[Example: Today Curova Pharma serves doctors, hospitals and distributors across Assam, Nagaland, Meghalaya and West Bengal, with new molecules added every quarter.]',
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            kicker="About Us"
            title="The Story Behind Curova"
            subtitle="A young pharmaceutical company built on an old-fashioned idea — that good medicine should be honest, effective and affordable."
          />
        </Reveal>

        <div className="mt-16 grid lg:grid-cols-2 gap-14 items-start">
          {/* Story */}
          <Reveal className="space-y-5 text-slate-600 leading-relaxed text-lg">
            <p>
              <strong className="text-slate-900">Who we are.</strong>{' '}
              [Example: Curova Pharma Pvt. Ltd. is a pharmaceutical marketing and
              distribution company headquartered in Guwahati, Assam, India. We were
              started in 2023 by Mr. Swarup Kumar Saha along with (Co-founder Name),
              who together bring over 15 years of experience in pharma sales and
              healthcare distribution.]
            </p>
            <p>
              <strong className="text-slate-900">How it started.</strong>{' '}
              [Example: The idea was born when our founders, working across rural
              and semi-urban markets, kept meeting patients who skipped full courses
              of treatment because branded medicines were unaffordable. Curova was
              created to close that gap — the same quality molecules, manufactured
              in WHO-GMP certified facilities, priced for everyone.]
            </p>
            <p>
              <strong className="text-slate-900">Where we are based.</strong>{' '}
              [Example: Our registered office and central warehouse are in Guwahati,
              Assam, with super-stockists in Dimapur and Siliguri serving the wider
              North-East and Eastern India.]
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              <ValueCard
                title="Our Mission"
                text="To make dependable, doctor-trusted medicines accessible and affordable to every household we reach."
              />
              <ValueCard
                title="Our Vision"
                text="To become the most trusted regional pharma brand in Eastern India — known for quality, ethics and service."
              />
            </div>
          </Reveal>

          {/* Timeline */}
          <div className="relative pl-8 border-l-2 border-sky-200 space-y-10">
            {milestones.map((m, i) => (
              <Reveal key={m.year} delay={i * 120} className="relative">
                <span className="absolute -left-[41px] flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 ring-4 ring-orange-100" />
                <p className="text-sm font-black uppercase tracking-wider text-sky-700">{m.year}</p>
                <h3 className="mt-1 text-xl font-bold text-slate-900">{m.title}</h3>
                <p className="mt-2 text-slate-600 leading-relaxed">{m.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ValueCard({ title, text }) {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-100 p-6">
      <h4 className="font-black text-sky-800">{title}</h4>
      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{text}</p>
    </div>
  )
}

export function SectionHeading({ kicker, title, subtitle, light = false }) {
  return (
    <div className="max-w-3xl mx-auto text-center">
      <span className="inline-block rounded-full bg-orange-100 px-4 py-1.5 text-sm font-black uppercase tracking-wider text-orange-600">
        {kicker}
      </span>
      <h2 className={`mt-4 text-3xl sm:text-4xl font-black tracking-tight ${light ? 'text-white' : 'text-slate-900'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-lg leading-relaxed ${light ? 'text-sky-100' : 'text-slate-600'}`}>{subtitle}</p>
      )}
    </div>
  )
}
