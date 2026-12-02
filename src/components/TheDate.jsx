import { WEDDING } from '../config/wedding'
import ScratchCard, { ScratchRevealLabel } from './ScratchCard'
import { FloralDivider } from './Ornaments'
import { Reveal, GoldenParticles } from './Fx'

export default function TheDate() {
  return (
    <section
      className="lux-section"
      id="the-date"
      style={{ background: 'linear-gradient(180deg, var(--ivory-deep), var(--ivory))' }}
    >
      <GoldenParticles count={8} />
      <div className="lux-inner">
        <Reveal className="lux-header">
          <p className="section-eyebrow">Scratch to Reveal</p>
          <h2 className="section-title">The Date</h2>
          <FloralDivider width={200} />
          <p className="section-sub">Gently scratch the golden panels below</p>
        </Reveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))',
            gap: 20,
            maxWidth: 900,
            margin: '0 auto',
          }}
        >
          <ScratchCard hint="Scratch me">
            <ScratchRevealLabel label="We are marrying on" value={WEDDING.dayName} sub={WEDDING.hijriDateFull} />
          </ScratchCard>

          <ScratchCard hint="Reveal the day">
            <ScratchRevealLabel label="The date is" value={WEDDING.dateDisplay} sub={WEDDING.dateLong} />
          </ScratchCard>

          <ScratchCard hint="Almost there">
            <ScratchRevealLabel label="Celebration begins" value="4:00 PM" sub="Nikah Ceremony" />
          </ScratchCard>
        </div>
      </div>
    </section>
  )
}
