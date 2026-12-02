import { MapPin, Navigation } from 'lucide-react'
import { WEDDING } from '../config/wedding'
import { FloralDivider } from './Ornaments'
import { Reveal } from './Fx'

export default function Venue() {
  return (
    <section
      className="lux-section"
      id="venue"
      style={{ background: 'linear-gradient(180deg, var(--ivory), var(--ivory-deep))' }}
    >
      <div className="lux-inner">
        <Reveal className="lux-header">
          <p className="section-eyebrow">Where We Celebrate</p>
          <h2 className="section-title">Wedding Venue</h2>
          <FloralDivider width={200} />
        </Reveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))',
            gap: 26,
            alignItems: 'stretch',
            maxWidth: 980,
            margin: '0 auto',
          }}
        >
          <Reveal>
            <div
              className="parchment-card"
              style={{
                padding: 'clamp(26px, 6vw, 40px)',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 14,
                textAlign: 'center',
                borderRadius: 20,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <span
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'radial-gradient(circle at 32% 26%, #FFFDF8, var(--ivory-deep))',
                    border: '1.5px solid var(--gold)',
                    color: 'var(--gold-deep)',
                    boxShadow: '0 0 0 6px rgba(198,161,91,0.15)',
                  }}
                >
                  <MapPin size={24} strokeWidth={1.5} />
                </span>
              </div>

              <h3 className="serif" style={{ fontSize: 'clamp(1.4rem, 5vw, 1.9rem)', fontWeight: 500, lineHeight: 1.3 }}>
                {WEDDING.venue.name}
              </h3>
              <p className="serif" style={{ color: 'var(--ink-soft)', lineHeight: 1.7, fontSize: '1.02rem' }}>
                {WEDDING.venue.address}
              </p>

              <a
                className="btn-gold"
                href={WEDDING.venue.directionsUrl}
                target="_blank"
                rel="noreferrer"
                style={{ marginTop: 10, justifyContent: 'center' }}
              >
                <Navigation size={16} strokeWidth={1.8} />
                Get Directions
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div
              className="gold-frame"
              style={{
                borderRadius: 20,
                overflow: 'hidden',
                minHeight: 300,
                height: '100%',
                background: 'var(--cream-white)',
                boxShadow: '0 18px 44px rgba(122,96,51,0.18)',
              }}
            >
              <iframe
                title="Wedding venue map"
                src={WEDDING.venue.mapsEmbed}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0, width: '100%', height: '100%', minHeight: 300, display: 'block' }}
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
