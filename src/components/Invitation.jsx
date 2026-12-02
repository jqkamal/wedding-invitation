import { WEDDING } from '../config/wedding'
import { CornerOrnament, FloralDivider, EightPointStar } from './Ornaments'
import { Reveal } from './Fx'

export default function Invitation() {
  return (
    <section
      className="lux-section"
      id="invitation"
      style={{ background: 'linear-gradient(180deg, var(--ivory), var(--ivory-deep) 60%, var(--ivory))' }}
    >
      <div className="lux-inner">
        <Reveal className="lux-header">
          <p className="section-eyebrow">With Great Pleasure</p>
          <h2 className="section-title">Wedding Invitation</h2>
          <FloralDivider width={200} />
        </Reveal>

        <Reveal delay={0.1}>
          <div
            className="parchment-card"
            style={{
              maxWidth: 720,
              margin: '0 auto',
              padding: 'clamp(30px, 7vw, 56px)',
              borderRadius: 22,
              textAlign: 'center',
            }}
          >
            <CornerOrnament size={72} style={{ position: 'absolute', top: 14, left: 14 }} />
            <CornerOrnament size={72} flipX style={{ position: 'absolute', top: 14, right: 14 }} />
            <CornerOrnament size={72} flipY style={{ position: 'absolute', bottom: 14, left: 14 }} />
            <CornerOrnament size={72} flipX flipY style={{ position: 'absolute', bottom: 14, right: 14 }} />

            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
              <EightPointStar size={26} />
            </div>

            <p className="serif" style={{ fontStyle: 'italic', color: 'var(--ink-soft)', lineHeight: 1.8, fontSize: 'clamp(1rem, 3.6vw, 1.18rem)', maxWidth: 520, margin: '0 auto 34px' }}>
              {WEDDING.invitationMessage}
            </p>

            <p className="section-eyebrow" style={{ fontSize: '0.6rem', marginBottom: 8 }}>{WEDDING.bride.role}</p>
            <h3 className="script" style={{ fontSize: 'clamp(2rem, 8vw, 3rem)', color: 'var(--gold-deep)' }}>
              {WEDDING.bride.fullName}
            </h3>
            <p className="serif" style={{ color: 'var(--ink-soft)', fontSize: 'clamp(0.95rem, 3.2vw, 1.05rem)', marginTop: 6 }}>
              {WEDDING.bride.parents}
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', margin: '22px 0' }}>
              <FloralDivider width={220} />
            </div>

            <p className="section-eyebrow" style={{ fontSize: '0.6rem', marginBottom: 8 }}>{WEDDING.groom.role}</p>
            <h3 className="script" style={{ fontSize: 'clamp(2rem, 8vw, 3rem)', color: 'var(--gold-deep)' }}>
              {WEDDING.groom.fullName}
            </h3>
            <p className="serif" style={{ color: 'var(--ink-soft)', fontSize: 'clamp(0.95rem, 3.2vw, 1.05rem)', marginTop: 6 }}>
              {WEDDING.groom.parents}
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', margin: '26px 0 18px' }}>
              <FloralDivider width={160} />
            </div>

            <p className="serif" style={{ letterSpacing: '0.14em', color: 'var(--gold-deep)', fontSize: 'clamp(1.05rem, 4vw, 1.3rem)' }}>
              {WEDDING.dateLong}
            </p>
            <p className="section-eyebrow" style={{ marginTop: 8 }}>{WEDDING.venue.name} · {WEDDING.venue.city}</p>
            <p className="serif" style={{ fontStyle: 'italic', color: 'var(--ink-soft)', marginTop: 16, fontSize: '0.98rem' }}>
              {WEDDING.familyHosts}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
