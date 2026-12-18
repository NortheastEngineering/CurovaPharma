import { useRef } from 'react'
import logo from '../assets/curova-logo.webp'
import Tilt from './fx/Tilt'

export default function Hero() {
  const sectionRef = useRef(null)
  const layerRef = useRef(null)
  const frame = useRef(0)

  // Parallax: background ornaments drift opposite the cursor (desktop only)
  const onMove = (e) => {
    if (window.matchMedia('(hover: none)').matches) return
    const rect = sectionRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      if (layerRef.current) {
        layerRef.current.style.transform = `translate3d(${x * -24}px, ${y * -18}px, 0)`
      }
    })
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={onMove}
      className="relative min-h-screen flex items-center overflow-hidden animated-gradient"
    >
      {/* Parallax ornament layer */}
      <div ref={layerRef} className="absolute inset-0 transition-transform duration-300 ease-out">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-sky-300/30 blur-3xl animate-blob" />
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-orange-300/30 blur-3xl animate-blob [animation-delay:-9s]" />
        <div className="absolute top-1/3 left-1/2 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl animate-blob [animation-delay:-4s]" />

        {/* floating capsule pills */}
        <Pill className="left-[6%] top-[20%] rotate-[24deg] animate-float hidden sm:block" from="#0284c7" to="#38bdf8" />
        <Pill className="right-[10%] top-[14%] -rotate-[18deg] animate-float-rev hidden sm:block" from="#f59e0b" to="#fbbf24" />
        <Pill className="left-[14%] bottom-[12%] rotate-[60deg] animate-float-slow hidden lg:block" from="#fb923c" to="#fdba74" />
        <Pill className="right-[20%] bottom-[20%] -rotate-[40deg] animate-float hidden lg:block" from="#0ea5e9" to="#7dd3fc" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-28 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur border border-sky-100 px-4 py-1.5 text-sm font-bold text-sky-800 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
            Quality Medicines, Honest Prices
          </span>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-tight">
            Your Trusted Partner in{' '}
            <span className="text-gradient">Healthcare</span>
          </h1>

          <p className="mt-6 text-lg text-slate-600 max-w-xl leading-relaxed">
            Curova Pharma brings world-class, affordable medicines to every doctor,
            pharmacy and patient we serve — from potent antibiotics to everyday
            nutrition. Trusted by healthcare professionals across the region.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#products"
              className="rounded-full bg-gradient-to-r from-sky-600 to-blue-700 px-8 py-3.5 text-white font-bold shadow-lg shadow-sky-600/30 hover:shadow-xl hover:shadow-sky-600/40 hover:-translate-y-0.5 active:translate-y-0 transition-all"
            >
              Explore Our Products
            </a>
            <a
              href="#join"
              className="rounded-full border-2 border-orange-500 bg-white/60 backdrop-blur px-8 py-3.5 text-orange-600 font-bold hover:bg-orange-500 hover:text-white hover:-translate-y-0.5 active:translate-y-0 transition-all"
            >
              Partner With Us
            </a>
          </div>

          {/* Trust strip */}
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-slate-500">
            <span className="flex items-center gap-2">
              <Check /> WHO-GMP Certified Manufacturing
            </span>
            <span className="flex items-center gap-2">
              <Check /> Doctor-Recommended Formulations
            </span>
            <span className="flex items-center gap-2">
              <Check /> Pan-Regional Distribution
            </span>
          </div>
        </div>

        {/* Right: 3D tilting logo card */}
        <div className="relative hidden lg:flex justify-center perspective-1200">
          <Tilt max={12} className="relative rounded-3xl">
            <div className="relative overflow-hidden rounded-3xl bg-white/70 backdrop-blur-xl shadow-2xl p-12 border border-white/60 preserve-3d">
              <span className="card-shine rounded-3xl" />
              <img src={logo} alt="Curova Pharma logo" className="w-96 max-w-full [transform:translateZ(40px)]" />
              <p className="mt-6 text-center text-slate-500 font-semibold tracking-wide [transform:translateZ(24px)]">
                Caring today, for a healthier tomorrow.
              </p>
            </div>
          </Tilt>
          <div className="absolute -bottom-6 -right-2 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white px-6 py-4 shadow-xl shadow-orange-500/30 animate-float-rev">
            <p className="text-2xl font-black">6+</p>
            <p className="text-xs font-bold uppercase tracking-wider">Trusted Products</p>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-400 hover:text-sky-600 transition-colors"
        aria-label="Scroll down"
      >
        <svg className="h-8 w-8 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </a>
    </section>
  )
}

// A soft CSS "capsule" — two-tone rounded pill with a highlight
function Pill({ className = '', from, to }) {
  return (
    <span
      aria-hidden
      className={`absolute h-7 w-16 rounded-full opacity-70 shadow-lg ${className}`}
      style={{
        background: `linear-gradient(90deg, ${from} 0 50%, ${to} 50% 100%)`,
        boxShadow: 'inset 0 4px 6px rgba(255,255,255,.45), inset 0 -4px 6px rgba(0,0,0,.18), 0 10px 24px rgba(2,132,199,.18)',
      }}
    />
  )
}

function Check() {
  return (
    <svg className="h-5 w-5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  )
}
