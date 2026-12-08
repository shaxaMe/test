import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const POPUP_DURATION = 5000 // ms — long enough to enjoy the dance

// Ievan Polkka — the viral "That's the end of our presentation" cat music
const IEVAN_POLKKA = 'https://archive.org/download/soundcloud-517235301/517235301.mp3'

const CORRECT_SFX = [
  IEVAN_POLKKA,
  IEVAN_POLKKA,
  IEVAN_POLKKA,
  'https://assets.mixkit.co/active_storage/sfx/1434/1434-preview.mp3',
]
const WRONG_SFX = [
  'https://assets.mixkit.co/active_storage/sfx/2955/2955-preview.mp3',
  'https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3',
  'https://assets.mixkit.co/active_storage/sfx/209/209-preview.mp3',
]

// ─── Entrance configs ─────────────────────────────────────────────────────
const ENTRANCES = {
  dropFromTop:    { initial: { y: '-100vh', scale: 0.55, opacity: 0, rotate: -12 }, animate: { y: 0, scale: 1, opacity: 1, rotate: 0 }, transition: { type: 'spring', stiffness: 280, damping: 22 } },
  slideFromLeft:  { initial: { x: '-100vw', scale: 0.65, opacity: 0, rotate: -18 }, animate: { x: 0, scale: 1, opacity: 1, rotate: 0 }, transition: { type: 'spring', stiffness: 240, damping: 24 } },
  slideFromRight: { initial: { x:  '100vw', scale: 0.65, opacity: 0, rotate:  18 }, animate: { x: 0, scale: 1, opacity: 1, rotate: 0 }, transition: { type: 'spring', stiffness: 240, damping: 24 } },
  diagonal:       { initial: { x: '-70vw', y: '-70vh', scale: 0.4, opacity: 0, rotate: -30 }, animate: { x: 0, y: 0, scale: 1, opacity: 1, rotate: 0 }, transition: { type: 'spring', stiffness: 220, damping: 20 } },
  centerReveal:   { initial: { scale: 0, opacity: 0, rotate: 180 }, animate: { scale: 1, opacity: 1, rotate: 0 }, transition: { type: 'spring', stiffness: 320, damping: 24 } },
  riseFromBelow:  { initial: { y:  '100vh', scale: 0.55, opacity: 0 }, animate: { y: 0, scale: 1, opacity: 1 }, transition: { type: 'spring', stiffness: 240, damping: 22 } },
}

// ─── Particle burst ───────────────────────────────────────────────────────
function Particle({ isCorrect, index, total }) {
  const angle = (index / total) * 360 + Math.random() * 20
  const dist  = 80 + Math.random() * 160
  const x     = Math.cos((angle * Math.PI) / 180) * dist
  const y     = Math.sin((angle * Math.PI) / 180) * dist - 60
  const colors = isCorrect
    ? ['#fbbf24','#34d399','#a78bfa','#f9a8d4','#6ee7b7','#38bdf8','#fb923c']
    : ['#f97316','#fca5a5','#fdba74','#fcd34d','#f43f5e','#e879f9']
  const color = colors[index % colors.length]
  const w = Math.random() > 0.5 ? 10 : 6
  const h = Math.random() > 0.5 ? 10 : 16

  return (
    <motion.div
      className="absolute rounded-sm pointer-events-none"
      style={{ background: color, top: '50%', left: '50%', width: w, height: h }}
      initial={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 0 }}
      animate={{ x, y, opacity: 0, scale: 0.1, rotate: angle * 3 }}
      transition={{ duration: 1.0 + Math.random() * 0.7, ease: 'easeOut', delay: Math.random() * 0.1 }}
    />
  )
}

// ─── Screen flash on entry ────────────────────────────────────────────────
function ImpactFlash({ isCorrect }) {
  return (
    <motion.div
      className="absolute inset-0 pointer-events-none rounded-3xl"
      style={{ background: isCorrect ? 'rgba(74,222,128,0.35)' : 'rgba(248,113,113,0.35)' }}
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
    />
  )
}

// ─── Meme media: video → gif → emoji ─────────────────────────────────────
function MemeMedia({ meme, isCorrect, shouldReduceMotion }) {
  const [status, setStatus] = useState('video') // 'video' | 'gif' | 'emoji'
  const videoRef = useRef(null)
  const glowColor = isCorrect ? '#16a34a' : '#dc2626'

  useEffect(() => {
    setStatus(meme?.videoUrl ? 'video' : meme?.url ? 'gif' : 'emoji')
  }, [meme?.videoUrl, meme?.url])

  useEffect(() => {
    if (status === 'video' && videoRef.current) {
      videoRef.current.play().catch(() => setStatus(meme?.url ? 'gif' : 'emoji'))
    }
  }, [status])

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-black/20">
      {/* MP4 video (muted autoplay — allowed by all browsers) */}
      {status === 'video' && meme?.videoUrl && (
        <video
          ref={videoRef}
          key={meme.videoUrl}
          src={meme.videoUrl}
          muted
          loop
          playsInline
          autoPlay
          onError={() => setStatus(meme?.url ? 'gif' : 'emoji')}
          className="w-full h-full object-contain"
        />
      )}

      {/* GIF fallback */}
      {status === 'gif' && meme?.url && (
        <img
          src={meme.url}
          alt={meme.alt}
          onError={() => setStatus('emoji')}
          className="w-full h-full object-contain"
        />
      )}

      {/* Animated emoji fallback */}
      {status === 'emoji' && (
        <div className="relative flex items-center justify-center w-full h-full">
          <motion.div
            className="absolute inset-0 blur-3xl opacity-25 pointer-events-none"
            style={{ background: glowColor }}
            animate={shouldReduceMotion ? {} : { scale: [0.7, 1.3, 0.7], opacity: [0.15, 0.4, 0.15] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          />
          <motion.span
            className="select-none leading-none relative z-10"
            style={{
              fontSize: 'clamp(5rem, 22vw, 9rem)',
              filter: `drop-shadow(0 0 32px ${glowColor}) drop-shadow(0 0 64px ${glowColor}60)`,
            }}
            animate={shouldReduceMotion ? {} : {
              y: [0, -24, 0],
              scale: [1, 1.12, 1],
              rotate: isCorrect ? [-6, 6, -6] : [0, -18, 18, 0],
            }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          >
            {meme?.fallbackEmoji || (isCorrect ? '🎉' : '💀')}
          </motion.span>
        </div>
      )}
    </div>
  )
}

// ─── Scanlines ────────────────────────────────────────────────────────────
function Scanlines() {
  return (
    <div
      className="absolute inset-0 rounded-3xl pointer-events-none opacity-[0.04] z-10"
      style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.5) 2px, rgba(0,0,0,0.5) 4px)' }}
    />
  )
}

// ─── Main popup ───────────────────────────────────────────────────────────
export default function AnimalMemePopup({ triggerKey, meme, isCorrect, onDismiss, isMuted }) {
  const [visible, setVisible] = useState(true)
  const shouldReduceMotion = useReducedMotion()
  const timerRef = useRef(null)
  const sfxRef   = useRef(null)
  const duration = shouldReduceMotion ? 1800 : POPUP_DURATION

  useEffect(() => {
    setVisible(true)

    // Sound effect
    if (!isMuted) {
      const pool = isCorrect ? CORRECT_SFX : WRONG_SFX
      const audio = new Audio(pool[Math.floor(Math.random() * pool.length)])
      audio.volume = isCorrect ? 0.55 : 0.4
      audio.play().catch(() => {})
      sfxRef.current = audio
    }

    timerRef.current = setTimeout(() => {
      setVisible(false)
      setTimeout(onDismiss, 450)
    }, duration)

    return () => {
      clearTimeout(timerRef.current)
      if (sfxRef.current) { sfxRef.current.pause(); sfxRef.current = null }
    }
  }, [triggerKey])

  function dismiss() {
    clearTimeout(timerRef.current)
    setVisible(false)
    setTimeout(onDismiss, 400)
  }

  const entranceKey = meme?.entrance || 'centerReveal'
  const entrance    = ENTRANCES[entranceKey] || ENTRANCES.centerReveal
  const accentColor = isCorrect ? '#4ade80' : '#f87171'
  const cardBg      = isCorrect
    ? 'linear-gradient(165deg, #052e16 0%, #14532d 55%, #166534 100%)'
    : 'linear-gradient(165deg, #3b0a0a 0%, #7f1d1d 55%, #991b1b 100%)'
  const glowShadow  = isCorrect ? 'rgba(20,83,45,0.95)' : 'rgba(127,29,29,0.95)'
  const title   = isCorrect ? (meme?.victoryTitle  || 'CORRECT! 🔥')    : (meme?.defeatTitle  || 'BRO 💀')
  const subText = isCorrect ? (meme?.victorySubText || "Let's goooo!")   : (meme?.defeatSubText || 'The cat is judging you.')
  const pCount  = isCorrect ? 28 : 14

  return (
    <AnimatePresence>
      {visible && (
        // ── Dark backdrop ──────────────────────────────────────────────────
        <motion.div
          key={triggerKey}
          className="fixed inset-0 z-[9997] flex items-center justify-center p-3 sm:p-5"
          style={{ background: 'rgba(0,0,0,0.80)', backdropFilter: 'blur(4px)', cursor: 'pointer' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={dismiss}
        >
          {/* Colored ambient glow behind card */}
          <motion.div
            className="absolute w-[520px] h-[520px] rounded-full blur-3xl pointer-events-none"
            style={{ background: accentColor, opacity: 0 }}
            animate={{ opacity: [0, 0.18, 0.12] }}
            transition={{ duration: 0.5 }}
          />

          {/* ── Card ──────────────────────────────────────────────────────── */}
          <motion.div
            className="relative w-full max-w-[420px] sm:max-w-[480px] rounded-3xl overflow-hidden flex flex-col"
            style={{
              background: cardBg,
              border: `2px solid ${accentColor}45`,
              boxShadow: `0 32px 110px ${glowShadow}, 0 0 0 1px ${accentColor}25`,
              maxHeight: '92vh',
            }}
            initial={shouldReduceMotion ? { opacity: 0, scale: 0.9 } : entrance.initial}
            animate={shouldReduceMotion ? { opacity: 1, scale: 1 }   : entrance.animate}
            transition={shouldReduceMotion ? { duration: 0.2 } : entrance.transition}
            onClick={(e) => e.stopPropagation()}
          >
            <Scanlines />
            <ImpactFlash isCorrect={isCorrect} />

            {/* Particle burst */}
            {!shouldReduceMotion && (
              <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
                {Array.from({ length: pCount }).map((_, i) => (
                  <Particle key={i} isCorrect={isCorrect} index={i} total={pCount} />
                ))}
              </div>
            )}

            {/* Top bar */}
            <div
              className="flex items-center justify-center gap-2 py-2.5 flex-shrink-0 relative z-30"
              style={{ background: 'rgba(0,0,0,0.45)', borderBottom: `1px solid ${accentColor}30` }}
            >
              <span
                className="text-xs font-black uppercase tracking-widest"
                style={{ color: accentColor, textShadow: `0 0 14px ${accentColor}` }}
              >
                {isCorrect ? "🎵 THAT'S THE END OF THIS QUESTION 🎵" : '☠️ ASSESSMENT ARENA ☠️'}
              </span>
            </div>

            {/* Meme area — big and prominent */}
            <div
              className="relative flex-shrink-0 w-full overflow-hidden"
              style={{ height: 'clamp(200px, 46vh, 420px)' }}
            >
              <MemeMedia meme={meme} isCorrect={isCorrect} shouldReduceMotion={shouldReduceMotion} />
            </div>

            {/* Text section */}
            <div
              className="flex-shrink-0 px-5 pt-3 pb-4 text-center relative z-30"
              style={{ background: 'rgba(0,0,0,0.35)' }}
            >
              {meme?.name && (
                <motion.span
                  className="inline-block mb-2 px-3 py-0.5 rounded-full text-xs font-black uppercase tracking-widest"
                  style={{ background: `${accentColor}20`, border: `1px solid ${accentColor}50`, color: accentColor }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.25 }}
                >
                  {meme.name}
                </motion.span>
              )}

              <motion.p
                className="font-black text-2xl sm:text-3xl uppercase tracking-widest leading-tight"
                style={{
                  color: isCorrect ? '#fbbf24' : '#fca5a5',
                  textShadow: isCorrect
                    ? '0 0 24px rgba(251,191,36,0.9), 0 0 50px rgba(245,158,11,0.4)'
                    : '0 0 24px rgba(252,165,165,0.9), 0 0 50px rgba(239,68,68,0.4)',
                }}
                initial={{ opacity: 0, scale: 0.5, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 20, delay: 0.14 }}
              >
                {title}
              </motion.p>

              <motion.p
                className="mt-1.5 text-sm font-semibold"
                style={{ color: isCorrect ? '#86efac' : '#fdba74' }}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28 }}
              >
                {subText}
              </motion.p>

              <motion.p
                className="mt-2 text-[10px] font-medium"
                style={{ color: 'rgba(255,255,255,0.3)' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                tap anywhere to skip
              </motion.p>
            </div>

            {/* Countdown bar */}
            {!shouldReduceMotion && (
              <motion.div
                className="h-1.5 w-full flex-shrink-0"
                style={{
                  background: accentColor,
                  transformOrigin: 'left',
                  boxShadow: `0 0 10px ${accentColor}`,
                }}
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: duration / 1000, ease: 'linear', delay: 0.08 }}
              />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
