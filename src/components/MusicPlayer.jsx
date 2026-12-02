import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Music, Pause, VolumeX } from 'lucide-react'
import { WEDDING } from '../config/wedding'

/**
 * Floating music button. Autoplay is intentionally not attempted on load:
 * browsers block it. Playback starts on the first user interaction
 * (e.g. tapping the wax seal) or when the button itself is pressed.
 */
export default function MusicPlayer({ startSignal }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [blocked, setBlocked] = useState(false)

  useEffect(() => {
    audioRef.current = new Audio(WEDDING.music.src)
    audioRef.current.loop = true
    audioRef.current.volume = 0.55
    audioRef.current.preload = 'auto'
    return () => {
      audioRef.current?.pause()
      audioRef.current = null
    }
  }, [])

  const tryPlay = () =>
    audioRef.current
      ?.play()
      .then(() => {
        setPlaying(true)
        setBlocked(false)
      })
      .catch(() => {
        setPlaying(false)
        setBlocked(true)
      })

  // Start on first interaction anywhere (autoplay policy safe path)
  useEffect(() => {
    if (!startSignal) return
    tryPlay()
  }, [startSignal])

  const toggle = () => {
    if (!audioRef.current) return
    if (playing) {
      audioRef.current.pause()
      setPlaying(false)
    } else {
      tryPlay()
    }
  }

  return (
    <motion.button
      type="button"
      onClick={toggle}
      className={`music-fab ${playing ? 'playing' : ''}`}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: startSignal ? 0.4 : 0, duration: 0.6 }}
      aria-label={playing ? `Pause ${WEDDING.music.title}` : `Play ${WEDDING.music.title}`}
      title={blocked && !playing ? 'Tap to start the music' : WEDDING.music.title}
    >
      {playing ? (
        <Pause size={22} strokeWidth={1.6} />
      ) : (
        <Music size={22} strokeWidth={1.6} className="music-disc-spin" style={{ animationDuration: playing ? '5s' : '0s' }} />
      )}
      {blocked && !playing && (
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: -4,
            right: -4,
            width: 12,
            height: 12,
            borderRadius: '50%',
            background: '#C6A15B',
            boxShadow: '0 0 8px rgba(198,161,91,0.9)',
          }}
        />
      )}
      <VolumeX size={0} style={{ display: 'none' }} />
    </motion.button>
  )
}
