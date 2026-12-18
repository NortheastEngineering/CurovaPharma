import { useEffect, useRef, useState } from 'react'

// EDIT: replace these example figures with real company numbers.
const stats = [
  { value: 6, suffix: '+', label: 'Quality Products', sub: 'And growing every quarter' },
  { value: 500, suffix: '+', label: 'Pharmacies Served', sub: '[Example figure — edit]' },
  { value: 100, suffix: '+', label: 'Prescribing Doctors', sub: '[Example figure — edit]' },
  { value: 4, suffix: '', label: 'States Covered', sub: '[Example figure — edit]' },
]

export default function Stats() {
  return (
    <section className="relative py-16 bg-gradient-to-r from-sky-700 via-blue-800 to-sky-900 overflow-hidden">
      {/* soft glow ornaments */}
      <div className="absolute -top-20 left-1/4 h-64 w-64 rounded-full bg-sky-400/20 blur-3xl animate-blob" />
      <div className="absolute -bottom-24 right-1/5 h-64 w-64 rounded-full bg-orange-400/20 blur-3xl animate-blob [animation-delay:-7s]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-4xl sm:text-5xl font-black text-white tabular-nums">
                <CountUp to={s.value} />
                {s.suffix}
              </p>
              <p className="mt-2 font-bold text-orange-300">{s.label}</p>
              <p className="mt-1 text-sm text-sky-200">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Counts from 0 to `to` once the number scrolls into view.
function CountUp({ to, duration = 1600 }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (now) => {
          const t = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - t, 3)
          setN(Math.round(to * eased))
          if (t < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.5 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to, duration])

  return <span ref={ref}>{n}</span>
}
