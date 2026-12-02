import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MailOpen } from 'lucide-react'
import { WEDDING } from '../config/wedding'
import { CornerOrnament, EightPointStar } from './Ornaments'

export default function Envelope({ onOpened }) {
  const [opening, setOpening] = useState(false)
  const [gone, setGone] = useState(false)

  const handleOpen = () => {
    if (opening || gone) return
    setOpening(true)
    // Let the flap lift and card rise before handing control to the parent.
    setTimeout(() => onOpened?.(), 2100)
    setTimeout(() => setGone(true), 2600)
  }

  return (
    <AnimatePresence>
      {!gone && (
        <motion.section
          className="envelope-scene"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 50,
            background: 'linear-gradient(180deg, #FFF9F0 0%, #FBF3E4 55%, #F3E7D2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}
          aria-label="Open the wedding invitation"
        >
          {/* soft ambient blobs */}
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
            <div style={{ position: 'absolute', width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle, rgba(232,213,176,0.5), transparent 70%)', top: '-12%', left: '-10%' }} />
            <div style={{ position: 'absolute', width: 480, height: 480, borderRadius: '50%', background: 'radial-gradient(circle, rgba(217,190,138,0.35), transparent 70%)', bottom: '-16%', right: '-12%' }} />
          </div>

          <CornerOrnament size={110} style={{ position: 'absolute', top: 18, left: 18 }} />
          <CornerOrnament size={110} flipX style={{ position: 'absolute', top: 18, right: 18 }} />
          <CornerOrnament size={110} flipY style={{ position: 'absolute', bottom: 18, left: 18 }} />
          <CornerOrnament size={110} flipX flipY style={{ position: 'absolute', bottom: 18, right: 18 }} />

          {/* Envelope */}
          <motion.div
            className="envelope"
            onClick={handleOpen}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleOpen()}
            aria-label={`Open the wedding invitation of ${WEDDING.coupleShort}`}
            style={{
              position: 'relative',
              width: 'min(480px, 88vw)',
              aspectRatio: '4 / 2.9',
              cursor: opening ? 'default' : 'pointer',
              filter: 'drop-shadow(0 30px 60px rgba(122, 96, 51, 0.28))',
            }}
            animate={opening ? { scale: [1, 1.03, 1] } : { scale: 1 }}
            transition={{ duration: 0.9 }}
          >
            {/* envelope body */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(170deg, #FFFDF8, #F6EAD3)',
              border: '1px solid rgba(198,161,91,0.55)',
              borderRadius: 10,
              boxShadow: 'inset 0 0 0 6px rgba(255,253,248,0.7), inset 0 0 0 7px rgba(198,161,91,0.35)',
            }} />

            {/* inner card peeking while opening */}
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={opening ? { y: -110, opacity: 1 } : { y: 40, opacity: 0 }}
              transition={{ delay: 0.7, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'absolute',
                left: '7%',
                right: '7%',
                top: '12%',
                bottom: '18%',
                background: 'linear-gradient(180deg, #FFFDF8, #FFF9F0)',
                border: '1px solid rgba(198,161,91,0.5)',
                borderRadius: 8,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                zIndex: 2,
                padding: 10,
              }}
            >
              <span className="section-eyebrow" style={{ fontSize: '0.58rem' }}>You are invited</span>
              <span className="script" style={{ fontSize: 'clamp(1.6rem, 7vw, 2.4rem)' }}>
                {WEDDING.coupleShort}
              </span>
              <span className="serif" style={{ fontSize: '0.95rem', color: 'var(--ink-soft)' }}>{WEDDING.dateDisplay}</span>
            </motion.div>

            {/* front flaps (bottom V) drawn above card */}
            <svg viewBox="0 0 400 290" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 3 }} aria-hidden="true">
              <defs>
                <linearGradient id="flapGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#FFFDF8" />
                  <stop offset="1" stopColor="#F3E7D2" />
                </linearGradient>
              </defs>
              <path d="M0 290 L200 120 L400 290 Z" fill="url(#flapGrad)" stroke="rgba(198,161,91,0.5)" strokeWidth="1" />
            </svg>

            {/* top flap that lifts */}
            <motion.div
              initial={{ rotateX: 0 }}
              animate={opening ? { rotateX: 180 } : { rotateX: 0 }}
              transition={{ duration: 1.05, ease: [0.65, 0, 0.35, 1] }}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '52%',
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                zIndex: 4,
                backfaceVisibility: 'hidden',
              }}
            >
              <svg viewBox="0 0 400 152" preserveAspectRatio="none" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
                <path d="M0 0 H400 V152 L200 8 L0 152 Z" fill="#FBF3E4" stroke="rgba(198,161,91,0.55)" strokeWidth="1.5" />
              </svg>
            </motion.div>

            {/* wax seal */}
            <motion.button
              type="button"
              onClick={handleOpen}
              aria-label="Open invitation"
              initial={{ scale: 1 }}
              animate={opening ? { scale: 0, opacity: 0, rotate: 30 } : { scale: 1 }}
              transition={{ duration: 0.5 }}
              whileHover={opening ? undefined : { scale: 1.08 }}
              style={{
                position: 'absolute',
                left: '50%',
                top: '52%',
                transform: 'translate(-50%, -50%)',
                zIndex: 6,
                width: 74,
                height: 74,
                borderRadius: '50%',
                border: 'none',
                background: 'radial-gradient(circle at 32% 28%, #E3C98F, #C6A15B 55%, #9A7736)',
                boxShadow: '0 8px 22px rgba(154,119,54,0.5), inset 0 2px 6px rgba(255,255,255,0.45), inset 0 -3px 8px rgba(90,64,18,0.4)',
                color: '#FFF9F0',
                fontFamily: 'var(--script)',
                fontSize: '1.25rem',
                lineHeight: 1,
              }}
            >
              {WEDDING.initials}
            </motion.button>

            {/* hint */}
            <AnimatePresence>
              {!opening && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{
                    position: 'absolute',
                    bottom: -58,
                    left: 0,
                    right: 0,
                    textAlign: 'center',
                    color: 'var(--gold-deep)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <span className="section-eyebrow" style={{ fontSize: '0.62rem' }}>Tap the seal to open</span>
                  <MailOpen size={16} strokeWidth={1.5} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* caption above envelope */}
          <div style={{ position: 'absolute', top: 'clamp(48px, 9vh, 90px)', left: 0, right: 0, textAlign: 'center', padding: '0 24px' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>
              <EightPointStar size={22} />
            </div>
            <p className="section-eyebrow" style={{ marginBottom: 6 }}>The Wedding Of</p>
            <p className="script gold-glow" style={{ fontSize: 'clamp(1.9rem, 8vw, 3rem)' }}>{WEDDING.coupleShort}</p>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  )
}
