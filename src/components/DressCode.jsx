import { WEDDING } from '../config/wedding'
import { FloralDivider } from './Ornaments'
import { Reveal } from './Fx'

export default function DressCode() {
  const { dressCode } = WEDDING

  return (
    <section
      className="lux-section"
      id="dress-code"
      style={{ background: 'linear-gradient(180deg, var(--ivory-deep), #F7EDDA 60%, var(--ivory))' }}
    >
      <div className="lux-inner">
        <Reveal className="lux-header">
          <p className="section-eyebrow">What to Wear</p>
          <h2 className="section-title">Dress Code</h2>
          <FloralDivider width={200} />
          <p className="section-sub">
            {dressCode.formality} · Palette: {dressCode.palette}
          </p>
        </Reveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))',
            gap: 18,
            maxWidth: 980,
            margin: '0 auto',
          }}
        >
          {dressCode.gallery.map((item, i) => (
            <Reveal key={item.src} delay={(i % 4) * 0.1}>
              <figure
                className="gold-frame"
                style={{
                  borderRadius: 18,
                  overflow: 'hidden',
                  position: 'relative',
                  background: 'var(--cream-white)',
                  boxShadow: '0 14px 34px rgba(122,96,51,0.16)',
                }}
              >
                <div style={{ aspectRatio: '3 / 4', overflow: 'hidden' }}>
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.7s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                  />
                </div>
                <figcaption
                  className="serif"
                  style={{
                    fontStyle: 'italic',
                    color: 'var(--ink-soft)',
                    fontSize: '0.92rem',
                    textAlign: 'center',
                    padding: '12px 14px 16px',
                  }}
                >
                  {item.alt}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
