import { useRef } from 'react'

// 3D tilt-on-hover wrapper. Tilts toward the cursor with a moving light
// "shine". Inactive on touch devices (no hover), so mobile stays smooth.
export default function Tilt({ children, max = 10, className = '' }) {
  const ref = useRef(null)
  const frame = useRef(0)

  const onMove = (e) => {
    const el = ref.current
    if (!el || window.matchMedia('(hover: none)').matches) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      el.style.transform = `perspective(1100px) rotateX(${(0.5 - y) * max}deg) rotateY(${(x - 0.5) * max}deg) scale3d(1.015, 1.015, 1.015)`
      el.style.setProperty('--shine-x', `${x * 100}%`)
      el.style.setProperty('--shine-y', `${y * 100}%`)
    })
  }

  const onLeave = () => {
    const el = ref.current
    if (!el) return
    cancelAnimationFrame(frame.current)
    el.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`tilt-card transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  )
}
