import { SectionHeading } from './About'
import Reveal from './fx/Reveal'
import Tilt from './fx/Tilt'
import EnquiryForm from './EnquiryForm'

// ============================================================
// CONTACT DETAILS — all names, numbers and emails below are
// EXAMPLES. Replace them with the real contact persons.
// ============================================================
const people = [
  {
    name: 'Mr. Swarup Kumar Saha', // EDIT
    role: 'Founder & Managing Director',
    phone: '+91 98640 00001', // EDIT
    email: 'swarup@curovapharma.com', // EDIT
  },
  {
    name: 'Mr. Rajesh Sharma', // EDIT: example name
    role: 'Sales Head — North East',
    phone: '+91 98640 00002', // EDIT
    email: 'sales@curovapharma.com', // EDIT
  },
  {
    name: 'Ms. Priya Das', // EDIT: example name
    role: 'Distribution & Supply',
    phone: '+91 98640 00003', // EDIT
    email: 'orders@curovapharma.com', // EDIT
  },
]

const office = {
  // EDIT: real registered office address
  address: '[Example: House No. 12, G.S. Road, Ulubari, Guwahati, Assam — 781007, India]',
  hours: 'Mon – Sat, 9:30 AM – 6:30 PM',
  general: 'info@curovapharma.com', // EDIT
}

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-sky-800 via-blue-900 to-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            light
            kicker="Contact Us"
            title="Let's Talk Health"
            subtitle="For prescriptions queries, trade enquiries, distribution or careers — the Curova team is one call away."
          />
        </Reveal>

        <div className="mt-16 grid gap-8 lg:grid-cols-3 perspective-1200">
          {people.map((p, i) => (
            <Reveal key={p.name} delay={i * 120} className="h-full">
              <Tilt max={8} className="h-full rounded-3xl">
                <div className="relative h-full overflow-hidden rounded-3xl bg-white/10 backdrop-blur border border-white/15 p-8 text-white hover:bg-white/15 transition-colors">
                  <span className="card-shine" />
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-amber-500 text-2xl font-black shadow-lg">
                    {p.name.replace(/^(Mr\.|Ms\.|Mrs\.|Dr\.)\s*/, '').charAt(0)}
                  </div>
                  <h3 className="mt-5 text-xl font-black">{p.name}</h3>
                  <p className="text-sm font-semibold text-sky-300">{p.role}</p>
                  <div className="mt-5 space-y-2.5 text-sm">
                    <a href={`tel:${p.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 hover:text-orange-300 transition-colors">
                      <PhoneIcon /> {p.phone}
                    </a>
                    <a href={`mailto:${p.email}`} className="flex items-center gap-3 hover:text-orange-300 transition-colors">
                      <MailIcon /> {p.email}
                    </a>
                  </div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <EnquiryForm />
        </Reveal>

        {/* Office strip */}
        <Reveal className="mt-10 rounded-3xl bg-white/10 backdrop-blur border border-white/15 p-8 grid gap-6 sm:grid-cols-3 text-white">
          <div className="flex gap-4 items-start">
            <span className="mt-0.5 text-orange-400"><PinIcon /></span>
            <div>
              <p className="font-black text-sky-200 text-xs uppercase tracking-wider">Registered Office</p>
              <p className="mt-1 text-sm leading-relaxed">{office.address}</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <span className="mt-0.5 text-orange-400"><ClockIcon /></span>
            <div>
              <p className="font-black text-sky-200 text-xs uppercase tracking-wider">Working Hours</p>
              <p className="mt-1 text-sm">{office.hours}</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <span className="mt-0.5 text-orange-400"><MailIcon /></span>
            <div>
              <p className="font-black text-sky-200 text-xs uppercase tracking-wider">General Enquiries</p>
              <a href={`mailto:${office.general}`} className="mt-1 inline-block text-sm hover:text-orange-300 transition-colors">
                {office.general}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function PhoneIcon() {
  return (
    <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}
