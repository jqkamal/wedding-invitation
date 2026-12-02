import { motion } from 'framer-motion'
import { WEDDING } from '../config/wedding'
import { CornerOrnament, FloralDivider, CrescentStar } from './Ornaments'
import { GoldenParticles, FallingPetals } from './Fx'

export default function Welcome() {
  return (
    <section
      className="lux-section"
      id="welcome"
      style={{
        minHeight: '100svh',
        display: 'flex',
        alignItems: 'center',
        background:
          'radial-gradient(1200px 600px at 50% -10%, #FDF6E9 0%, var(--ivory) 55%), linear-gradient(180deg, var(--ivory), var(--ivory-deep))',
      }}
    >
      <GoldenParticles count={12} />
      <FallingPetals count={9} />

      <div className="lux-inner" style={{ textAlign: 'center', padding: '34px 0' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <CrescentStar size={44} />
        </motion.div>

        <motion.p
          className="section-eyebrow"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.8 }}
          style={{ marginTop: 16 }}
        >
          The Wedding Celebration Of
        </motion.p>

        <motion.h1
          className="script gold-glow"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 1 }}
          style={{ fontSize: 'clamp(2.9rem, 12vw, 5.5rem)', margin: '10px 0 2px' }}
        >
          {WEDDING.bride.shortName}
        </motion.h1>

        <motion.p
          className="serif"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          style={{ fontSize: 'clamp(1.3rem, 5vw, 2rem)', color: 'var(--gold)', letterSpacing: '0.2em' }}
        >
          &amp;
        </motion.p>

        <motion.h1
          className="script gold-glow"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 1 }}
          style={{ fontSize: 'clamp(2.9rem, 12vw, 5.5rem)', margin: '2px 0 12px' }}
        >
          {WEDDING.groom.shortName}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1.05, duration: 0.9 }}
          style={{ display: 'flex', justifyContent: 'center' }}
        >
          <FloralDivider width={240} />
        </motion.div>

        <motion.p
          className="serif"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.9 }}
          style={{ fontSize: 'clamp(1.15rem, 4.5vw, 1.6rem)', color: 'var(--gold-deep)', letterSpacing: '0.12em', marginTop: 8 }}
        >
          {WEDDING.dateDisplay}
        </motion.p>

        {/* Decorative frame with welcome message */}
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="parchment-card gold-frame"
          style={{ maxWidth: 620, margin: '34px auto 0', padding: 'clamp(24px, 6vw, 44px)', position: 'relative' }}
        >
          <CornerOrnament size={54} style={{ position: 'absolute', top: 10, left: 10 }} />
          <CornerOrnament size={54} flipX style={{ position: 'absolute', top: 10, right: 10 }} />
          <CornerOrnament size={54} flipY style={{ position: 'absolute', bottom: 10, left: 10 }} />
          <CornerOrnament size={54} flipX flipY style={{ position: 'absolute', bottom: 10, right: 10 }} />

          <p dir="rtl" style={{ fontFamily: "'Amiri', serif", fontSize: 'clamp(1.2rem, 4.5vw, 1.55rem)', color: 'var(--gold-deep)', lineHeight: 2, marginBottom: 14 }}>
            {WEDDING.quote.arabic}
          </p>
          <FloralDivider width={160} />
          <p className="serif" style={{ fontStyle: 'italic', color: 'var(--ink-soft)', lineHeight: 1.7, fontSize: 'clamp(0.98rem, 3.4vw, 1.12rem)', margin: '12px 0 8px' }}>
            “{WEDDING.quote.translation}”
          </p>
          <p className="section-eyebrow" style={{ fontSize: '0.6rem' }}>{WEDDING.quote.source}</p>

          <p style={{ marginTop: 20, lineHeight: 1.75, color: 'var(--ink)', fontSize: 'clamp(0.98rem, 3.4vw, 1.1rem)', fontFamily: 'var(--serif)' }}>
            {WEDDING.welcomeMessage}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
