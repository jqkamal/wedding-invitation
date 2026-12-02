import { useMemo } from 'react'
import { motion } from 'framer-motion'

/** Deterministic pseudo-random so SSR/re-renders keep the same field. */
function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

export function GoldenParticles({ count = 14 }) {
  const particles = useMemo(() => {
    const rand = seeded(7)
    return Array.from({ length: count }, (_, i) => {
      const size = 3 + rand() * 6
      return {
        id: i,
        left: rand() * 100,
        size,
        duration: 14 + rand() * 16,
        delay: -rand() * 24,
        drift: (rand() - 0.5) * 120,
      }
    })
  }, [count])

  return (
    <div className="particles-layer" aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 1 }}>
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            '--drift': `${p.drift}px`,
          }}
        />
      ))}
    </div>
  )
}

export function FallingPetals({ count = 10 }) {
  const petals = useMemo(() => {
    const rand = seeded(21)
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: rand() * 100,
      duration: 12 + rand() * 10,
      delay: -rand() * 18,
      sway: (rand() - 0.5) * 160,
      scale: 0.7 + rand() * 0.7,
    }))
  }, [count])

  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 1 }}>
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal"
          style={{
            left: `${p.left}%`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            transform: `scale(${p.scale})`,
            '--sway': `${p.sway}px`,
          }}
        />
      ))}
    </div>
  )
}

const revealVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0 },
}

export function Reveal({ children, delay = 0, className = '', once = true, ...rest }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.25 }}
      variants={revealVariants}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
