import { useEffect, useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

/**
 * Canvas scratch-off card. Paints a shimmering gold foil layer over the
 * children; scratching erases it via destination-out.
 */
export default function ScratchCard({ children, height = 150, onRevealed, hint = 'Scratch to reveal' }) {
  const canvasRef = useRef(null)
  const wrapRef = useRef(null)
  const drawing = useRef(false)
  const lastPoint = useRef(null)
  const cleared = useRef(false)
  const [started, setStarted] = useState(false)

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const rect = wrapRef.current.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    canvas.style.width = `${rect.width}px`
    canvas.style.height = `${rect.height}px`
    ctx.scale(dpr, dpr)

    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height)
    grad.addColorStop(0, '#D9BE8A')
    grad.addColorStop(0.35, '#F0DDB4')
    grad.addColorStop(0.55, '#C6A15B')
    grad.addColorStop(0.75, '#E8D5B0')
    grad.addColorStop(1, '#B08A45')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, rect.width, rect.height)

    // shimmer streaks
    ctx.globalAlpha = 0.25
    for (let i = 0; i < 22; i++) {
      ctx.beginPath()
      const x = Math.random() * rect.width
      ctx.moveTo(x, 0)
      ctx.lineTo(x - 24, rect.height)
      ctx.strokeStyle = i % 2 ? 'rgba(255,255,255,0.9)' : 'rgba(122,86,30,0.55)'
      ctx.lineWidth = Math.random() * 1.4 + 0.4
      ctx.stroke()
    }
    ctx.globalAlpha = 1

    // sparkles
    for (let i = 0; i < 26; i++) {
      const x = Math.random() * rect.width
      const y = Math.random() * rect.height
      const r = Math.random() * 2.2 + 0.6
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(255, 250, 235, 0.85)'
      ctx.fill()
    }

    // hint text
    ctx.font = '500 12px Jost, sans-serif'
    ctx.fillStyle = 'rgba(74, 59, 40, 0.65)'
    ctx.textAlign = 'center'
    ctx.fillText(hint.toUpperCase(), rect.width / 2, rect.height / 2 - 6)
    ctx.font = '18px serif'
    ctx.fillText('✦ ✦ ✦', rect.width / 2, rect.height / 2 + 18)
  }, [hint])

  useEffect(() => {
    paintFoil()
    const onResize = () => {
      if (!cleared.current) paintFoil()
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [paintFoil])

  const getPos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect()
    const source = e.touches && e.touches[0] ? e.touches[0] : e
    return { x: source.clientX - rect.left, y: source.clientY - rect.top }
  }

  const scratchAt = (x, y) => {
    const ctx = canvasRef.current.getContext('2d')
    ctx.globalCompositeOperation = 'destination-out'
    const brush = 26
    if (lastPoint.current) {
      const { x: lx, y: ly } = lastPoint.current
      const dist = Math.hypot(x - lx, y - ly)
      const steps = Math.max(1, Math.floor(dist / 6))
      for (let i = 1; i <= steps; i++) {
        const px = lx + ((x - lx) * i) / steps
        const py = ly + ((y - ly) * i) / steps
        ctx.beginPath()
        ctx.arc(px, py, brush, 0, Math.PI * 2)
        ctx.fill()
      }
    } else {
      ctx.beginPath()
      ctx.arc(x, y, brush, 0, Math.PI * 2)
      ctx.fill()
    }
    lastPoint.current = { x, y }
  }

  const start = (e) => {
    if (cleared.current) return
    setStarted(true)
    drawing.current = true
    const p = getPos(e)
    scratchAt(p.x, p.y)
  }

  const move = (e) => {
    if (!drawing.current || cleared.current) return
    e.preventDefault()
    const p = getPos(e)
    scratchAt(p.x, p.y)
  }

  const end = () => {
    if (!drawing.current) return
    drawing.current = false
    lastPoint.current = null
    // estimate cleared percentage on a coarse grid
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const { width, height } = canvas
    const data = ctx.getImageData(0, 0, width, height).data
    let clearCount = 0
    let total = 0
    for (let y = 0; y < height; y += 16) {
      for (let x = 0; x < width; x += 16) {
        total++
        if (data[(y * width + x) * 4 + 3] < 128) clearCount++
      }
    }
    if (!cleared.current && clearCount / total > 0.55) {
      cleared.current = true
      onRevealed?.()
    }
  }

  return (
    <motion.div
      ref={wrapRef}
      className="scratch-wrap"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
      style={{
        position: 'relative',
        borderRadius: 16,
        overflow: 'hidden',
        border: '1px solid rgba(198,161,91,0.6)',
        boxShadow: '0 14px 34px rgba(122,96,51,0.16)',
        background: 'linear-gradient(160deg, #FFFDF8, #FFF4E2)',
      }}
    >
      <div style={{ padding: '26px 18px', minHeight: height, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, textAlign: 'center' }}>
        {children}
      </div>
      <canvas
        ref={canvasRef}
        onTouchStart={start}
        onTouchMove={move}
        onTouchEnd={end}
        onMouseDown={start}
        onMouseMove={move}
        onMouseUp={end}
        onMouseLeave={end}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', touchAction: 'none', cursor: started ? 'grabbing' : 'pointer' }}
      />
    </motion.div>
  )
}

export function ScratchRevealLabel({ label, value, sub }) {
  return (
    <>
      <Sparkles size={20} strokeWidth={1.4} color="#A9823D" />
      <span className="section-eyebrow" style={{ fontSize: '0.6rem' }}>{label}</span>
      <span className="serif" style={{ fontSize: 'clamp(1.5rem, 6vw, 2rem)', color: 'var(--ink)', letterSpacing: '0.08em' }}>{value}</span>
      {sub && <span className="serif" style={{ fontStyle: 'italic', color: 'var(--ink-soft)', fontSize: '0.95rem' }}>{sub}</span>}
    </>
  )
}
