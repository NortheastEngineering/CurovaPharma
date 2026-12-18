import { useState } from 'react'
import products from '../data/products'

// ============================================================
// ENQUIRY FORM SETTINGS
// ENDPOINT: URL that receives the form as JSON (POST). Use a form service
// (e.g. Web3Forms / Formspree) or our own API on the Windows server.
// Leave it empty and the form falls back to opening WhatsApp with the
// message pre-filled, so it already works without a backend.
// ============================================================
const ENDPOINT = '' // EDIT: e.g. 'https://api.web3forms.com/submit' or '/api/enquiry'
const WHATSAPP_NUMBER = '919864000001' // EDIT: country code + number, no + or spaces

const enquiryTypes = ['Product enquiry', 'Distribution / PCD franchise', 'Trade / bulk order', 'Careers', 'Other']

const empty = { name: '', phone: '', email: '', type: enquiryTypes[0], product: '', message: '', website: '' }

export default function EnquiryForm() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please enter your name'
    if (!/^[+\d][\d\s-]{7,}$/.test(form.phone.trim())) e.phone = 'Enter a valid phone number'
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.message.trim()) e.message = 'Please write a short message'
    return e
  }

  const whatsappText = () =>
    [
      `*${form.type}* — Curova Pharma website`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email && `Email: ${form.email}`,
      form.product && `Product: ${form.product}`,
      `Message: ${form.message}`,
    ]
      .filter(Boolean)
      .join('\n')

  const submit = async (ev) => {
    ev.preventDefault()
    if (form.website) return // honeypot: bots fill this hidden field
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return

    if (!ENDPOINT) {
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText())}`, '_blank', 'noopener')
      setStatus('sent')
      return
    }
    setStatus('sending')
    try {
      const { website, ...payload } = form
      void website
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...payload, source: 'curovapharma website' }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
      setForm(empty)
    } catch {
      setStatus('error')
    }
  }

  const field =
    'w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder-sky-200/60 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/40'
  const label = 'mb-1.5 block text-xs font-black uppercase tracking-wider text-sky-200'
  const err = (k) => errors[k] && <p className="mt-1 text-xs font-semibold text-orange-300">{errors[k]}</p>

  if (status === 'sent') {
    return (
      <div className="rounded-3xl bg-white/10 backdrop-blur border border-white/15 p-10 text-center text-white">
        <p className="text-2xl font-black">Thank you!</p>
        <p className="mt-2 text-sm text-sky-100">
          {ENDPOINT ? 'Your enquiry has been received. Our team will contact you shortly.' : 'WhatsApp opened with your message — press send to reach our team.'}
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="mt-6 rounded-full bg-orange-500 px-6 py-2.5 text-sm font-black text-white hover:bg-orange-400 transition-colors">
          Send another enquiry
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-3xl bg-white/10 backdrop-blur border border-white/15 p-8 text-white">
      <h3 className="text-2xl font-black">Send us an enquiry</h3>
      <p className="mt-1 text-sm text-sky-200">We usually respond within one working day.</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-name" className={label}>Name *</label>
          <input id="enq-name" className={field} value={form.name} onChange={set('name')} autoComplete="name" />
          {err('name')}
        </div>
        <div>
          <label htmlFor="enq-phone" className={label}>Phone *</label>
          <input id="enq-phone" type="tel" className={field} value={form.phone} onChange={set('phone')} autoComplete="tel" />
          {err('phone')}
        </div>
        <div>
          <label htmlFor="enq-email" className={label}>Email</label>
          <input id="enq-email" type="email" className={field} value={form.email} onChange={set('email')} autoComplete="email" />
          {err('email')}
        </div>
        <div>
          <label htmlFor="enq-type" className={label}>Enquiry type</label>
          <select id="enq-type" className={field} value={form.type} onChange={set('type')}>
            {enquiryTypes.map((t) => <option key={t} className="text-slate-900">{t}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="enq-product" className={label}>Product (optional)</label>
          <select id="enq-product" className={field} value={form.product} onChange={set('product')}>
            <option value="" className="text-slate-900">— Not specific —</option>
            {products.map((p) => <option key={p.id} className="text-slate-900">{p.name}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="enq-message" className={label}>Message *</label>
          <textarea id="enq-message" rows={4} className={field} value={form.message} onChange={set('message')} />
          {err('message')}
        </div>
        {/* Honeypot — hidden from people, bots fill it */}
        <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={form.website} onChange={set('website')} name="website" />
      </div>

      {status === 'error' && (
        <p className="mt-4 text-sm font-semibold text-orange-300">Something went wrong. Please try again or call us directly.</p>
      )}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="mt-6 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-3 text-sm font-black text-white shadow-lg hover:shadow-orange-500/40 disabled:opacity-60 transition-shadow"
      >
        {status === 'sending' ? 'Sending…' : 'Send enquiry'}
      </button>
    </form>
  )
}
