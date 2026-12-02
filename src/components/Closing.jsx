import { WEDDING } from '../config/wedding'
import { CrescentStar, FloralDivider } from './Ornaments'
import { Reveal } from './Fx'

export default function Closing() {
  return (
    <section
      className="lux-section"
      id="closing"
      style={{
        minHeight: '60svh',
        display: 'flex',
        alignItems: 'center',
        textAlign: 'center',
        background:
          'radial-gradient(800px 420px at 50% 110%, rgba(217,190,138,0.35), transparent 70%), linear-gradient(180deg, var(--ivory), var(--ivory-deep))',
      }}
    >
      <div className="lux-inner">
        <Reveal>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
            <CrescentStar size={40} />
          </div>
          <p className="script gold-glow" style={{ fontSize: 'clamp(2.4rem, 9vw, 4.2rem)' }}>
            {WEDDING.coupleShort}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', margin: '14px 0' }}>
            <FloralDivider width={220} />
          </div>
          <p className="serif" style={{ fontStyle: 'italic', color: 'var(--ink-soft)', maxWidth: 520, margin: '0 auto', lineHeight: 1.8, fontSize: 'clamp(1rem, 3.6vw, 1.2rem)' }}>
            Your presence and prayers are the greatest gift. May Allah bless this union with love, mercy and lasting happiness.
          </p>
          <p className="section-eyebrow" style={{ marginTop: 26 }}>
            {WEDDING.familyHosts} · {WEDDING.year}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
