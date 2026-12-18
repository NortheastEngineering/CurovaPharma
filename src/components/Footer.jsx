import logo from '../assets/curova-logo.webp'

const quickLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Know More', href: '#know-more' },
  { label: 'How to Join', href: '#join' },
  { label: 'Contact Us', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <img src={logo} alt="Curova Pharma" className="h-12 w-auto" />
            <p className="mt-4 text-sm leading-relaxed max-w-xs">
              Curova Pharma — your trusted partner in healthcare. Quality medicines,
              honest prices, dependable service.
            </p>
          </div>

          <div>
            <h4 className="font-black text-white text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-orange-400 transition-colors">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-black text-white text-sm uppercase tracking-wider">Important Note</h4>
            <p className="mt-4 text-sm leading-relaxed">
              Product information on this website is intended for registered medical
              practitioners, pharmacists and trade partners. All medicines should be
              taken only under medical supervision.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>© {new Date().getFullYear()} Curova Pharma. All rights reserved.</p>
          {/* EDIT: add real drug licence / GST numbers below */}
          <p>[Example: Drug Licence No. AS-GHY-123456 | GSTIN 18ABCDE1234F1Z5]</p>
        </div>
      </div>
    </footer>
  )
}
