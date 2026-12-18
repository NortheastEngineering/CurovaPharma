import { SectionHeading } from './About'
import Reveal from './fx/Reveal'

// EDIT: update the steps, requirements and emails below with real details.
const tracks = [
  {
    title: 'Become a Distributor / Stockist',
    intro: 'Partner with us to distribute Curova products in your district or state.',
    steps: [
      'Share your firm name, drug licence no. & GST details',
      'Tell us the territory you want to cover',
      'Our team verifies and shares the trade scheme & margins',
      'Sign the partnership letter and place your first order',
    ],
    cta: 'Apply as Distributor',
    email: 'partners@curovapharma.com', // EDIT: real email
    accent: 'from-sky-600 to-blue-700',
  },
  {
    title: 'Join Our Field Team',
    intro: 'We are always looking for energetic Medical Representatives and Area Managers.',
    steps: [
      'Email your resume with your current HQ / territory',
      'Telephonic round with our sales head',
      'Personal interview & product training at HQ',
      'Receive offer letter and join your territory',
    ],
    cta: 'Apply for Careers',
    email: 'careers@curovapharma.com', // EDIT: real email
    accent: 'from-orange-500 to-amber-500',
  },
]

export default function HowToJoin() {
  return (
    <section id="join" className="py-24 bg-gradient-to-b from-sky-50 to-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            kicker="How to Join"
            title="Grow With Curova"
            subtitle="Whether you want to distribute our products or build your career in pharma sales — joining the Curova family takes just four simple steps."
          />
        </Reveal>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          {tracks.map((t, i) => (
            <Reveal key={t.title} delay={i * 150} className="h-full">
              <div className="h-full rounded-3xl bg-white border border-slate-100 shadow-md hover:shadow-xl transition-shadow p-8 sm:p-10 flex flex-col">
              <h3 className="text-2xl font-black text-slate-900">{t.title}</h3>
              <p className="mt-2 text-slate-600">{t.intro}</p>

              <ol className="mt-8 space-y-5 flex-1">
                {t.steps.map((s, i) => (
                  <li key={s} className="flex gap-4 items-start">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${t.accent} text-white font-black shadow`}
                    >
                      {i + 1}
                    </span>
                    <p className="text-slate-700 font-medium pt-1.5">{s}</p>
                  </li>
                ))}
              </ol>

              <a
                href={`mailto:${t.email}?subject=${encodeURIComponent(t.cta + ' — Curova Pharma')}`}
                className={`mt-9 inline-flex justify-center rounded-full bg-gradient-to-r ${t.accent} px-8 py-3.5 font-bold text-white shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all`}
              >
                {t.cta} →
              </a>
                <p className="mt-3 text-center text-sm text-slate-500">
                  or write to <span className="font-bold text-slate-700">{t.email}</span>
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
