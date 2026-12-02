import { motion } from 'framer-motion'
import { MoonStar, Sparkles, Utensils } from 'lucide-react'
import { WEDDING } from '../config/wedding'
import { FloralDivider } from './Ornaments'
import { Reveal } from './Fx'

const ICONS = {
  'moon-star': MoonStar,
  sparkles: Sparkles,
  utensils: Utensils,
}

export default function Schedule() {
  return (
    <section
      className="lux-section"
      id="schedule"
      style={{ background: 'linear-gradient(180deg, var(--ivory-deep), #F7EDDA)' }}
    >
      <div className="lux-inner">
        <Reveal className="lux-header">
          <p className="section-eyebrow">Order of the Day</p>
          <h2 className="section-title">Event Schedule</h2>
          <FloralDivider width={200} />
        </Reveal>

        <div style={{ maxWidth: 560, margin: '0 auto', position: 'relative' }}>
          {/* golden timeline spine */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: 27,
              top: 8,
              bottom: 8,
              width: 2,
              background: 'linear-gradient(180deg, transparent, var(--gold) 12%, var(--gold) 88%, transparent)',
            }}
          />

          {WEDDING.events.map((event, i) => {
            const Icon = ICONS[event.icon] || Sparkles
            return (
              <Reveal key={event.name} delay={i * 0.15}>
                <div style={{ display: 'flex', gap: 22, marginBottom: 36, position: 'relative' }}>
                  {/* node */}
                  <div style={{ position: 'relative', zIndex: 2, flexShrink: 0 }}>
                    <motion.div
                      whileHover={{ scale: 1.08 }}
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'radial-gradient(circle at 32% 26%, #FFFDF8, var(--ivory-deep))',
                        border: '1.5px solid var(--gold)',
                        boxShadow: '0 0 0 6px rgba(198,161,91,0.15), 0 8px 20px rgba(122,96,51,0.2)',
                        color: 'var(--gold-deep)',
                      }}
                    >
                      <Icon size={22} strokeWidth={1.5} />
                    </motion.div>
                  </div>

                  <div
                    className="parchment-card"
                    style={{ flex: 1, padding: '20px 22px', borderRadius: 16 }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, flexWrap: 'wrap' }}>
                      <h3 className="serif" style={{ fontSize: 'clamp(1.2rem, 4.6vw, 1.5rem)', fontWeight: 500 }}>{event.name}</h3>
                      <span
                        className="serif"
                        style={{
                          color: 'var(--gold-deep)',
                          letterSpacing: '0.1em',
                          fontSize: '1.05rem',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {event.time}
                      </span>
                    </div>
                    <p className="section-eyebrow" style={{ fontSize: '0.58rem', margin: '6px 0 8px' }}>{event.date}</p>
                    <p className="serif" style={{ fontStyle: 'italic', color: 'var(--ink-soft)', fontSize: '0.98rem', lineHeight: 1.6 }}>
                      {event.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
