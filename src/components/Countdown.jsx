import { useEffect, useMemo, useState } from 'react'
import { WEDDING } from '../config/wedding'
import { FloralDivider } from './Ornaments'
import { Reveal, FallingPetals, GoldenParticles } from './Fx'

function getTimeLeft(target) {
  const diff = Math.max(0, target - Date.now())
  const seconds = Math.floor(diff / 1000) % 60
  const minutes = Math.floor(diff / 60000) % 60
  const hours = Math.floor(diff / 3600000) % 24
  const days = Math.floor(diff / 86400000)
  return { days, hours, minutes, seconds, done: diff === 0 }
}

export default function Countdown() {
  const target = useMemo(() => new Date(WEDDING.dateISO).getTime(), [])
  const [left, setLeft] = useState(() => getTimeLeft(target))

  useEffect(() => {
    const id = setInterval(() => setLeft(getTimeLeft(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  const cells = [
    { label: 'Days', value: left.days },
    { label: 'Hours', value: left.hours },
    { label: 'Minutes', value: left.minutes },
    { label: 'Seconds', value: left.seconds },
  ]

  return (
    <section
      className="lux-section"
      id="countdown"
      style={{
        background:
          'radial-gradient(900px 480px at 50% 0%, #FDF6E9, transparent 70%), linear-gradient(180deg, #F7EDDA, var(--ivory-deep))',
      }}
    >
      <GoldenParticles count={10} />
      <FallingPetals count={8} />

      <div className="lux-inner" style={{ textAlign: 'center' }}>
        <Reveal className="lux-header">
          <p className="section-eyebrow">Counting the Moments</p>
          <h2 className="section-title">Until We Say &ldquo;I Do&rdquo;</h2>
          <FloralDivider width={200} />
        </Reveal>

        {left.done ? (
          <Reveal>
            <p className="script gold-glow" style={{ fontSize: 'clamp(2.2rem, 9vw, 4rem)' }}>
              Alhamdulillah — the day is here!
            </p>
          </Reveal>
        ) : (
          <Reveal delay={0.1}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                gap: 'clamp(8px, 2.5vw, 18px)',
                maxWidth: 640,
                margin: '0 auto',
              }}
            >
              {cells.map((cell) => (
                <div
                  key={cell.label}
                  className="parchment-card gold-frame"
                  style={{ padding: 'clamp(14px, 4vw, 26px) 6px', borderRadius: 16 }}
                >
                  <div
                    className="serif gold-glow"
                    style={{
                      fontSize: 'clamp(1.7rem, 7vw, 3rem)',
                      color: 'var(--gold-deep)',
                      fontVariantNumeric: 'tabular-nums',
                      lineHeight: 1.1,
                    }}
                  >
                    {String(cell.value).padStart(2, '0')}
                  </div>
                  <div className="section-eyebrow" style={{ fontSize: 'clamp(0.5rem, 2vw, 0.62rem)', marginTop: 8 }}>
                    {cell.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        )}

        <Reveal delay={0.2}>
          <p className="serif" style={{ fontStyle: 'italic', color: 'var(--ink-soft)', marginTop: 30, fontSize: 'clamp(1rem, 3.6vw, 1.2rem)' }}>
            {WEDDING.dateLong} · {WEDDING.hijriDate}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
