import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const TOTAL_MS = 20000

const IEVAN_POLKKA = 'https://archive.org/download/soundcloud-517235301/517235301.mp3'

// Subtitle + caption script — driven by elapsed seconds
const SUBTITLES = [
  { text: '🎉 END OF TEST! 🎉',               start: 0,    end: 2.8,  style: 'hero'   },
  { text: 'HEY YOU! YES, YOU! 😂',             start: 3.0,  end: 4.8,  style: 'normal' },
  { text: 'YOU FINISHED ALL 15 QUESTIONS! 🎊', start: 5.0,  end: 6.8,  style: 'normal' },
  { text: 'NOW STOP STUDYING…',                start: 7.0,  end: 8.3,  style: 'normal' },
  { text: 'AND DANCE WITH ME! 🕺',             start: 8.3,  end: 9.6,  style: 'normal' },
  { text: '👈 LEFT!  RIGHT! 👉',               start: 9.6,  end: 10.8, style: 'dance'  },
  { text: 'SHAKE IT! 😂',                      start: 10.8, end: 11.9, style: 'dance'  },
  { text: 'ONE MORE TIME! 🎵',                 start: 11.9, end: 13.0, style: 'dance'  },
  { text: "LET'S GOOOOOO! 🔥",                start: 13.0, end: 14.4, style: 'normal' },
  { text: 'WHY ARE YOU SITTING THERE?!',       start: 14.4, end: 15.5, style: 'normal' },
  { text: 'YOU DID IT! NOW GO CELEBRATE! 🎉',  start: 15.5, end: 17.0, style: 'finale' },
  { text: 'HAHAHA! 😂😂😂',                   start: 17.0, end: 18.0, style: 'finale' },
  { text: '🏆 YOU SURVIVED ALL 15 QUESTIONS!', start: 18.0, end: 20.5, style: 'finale' },
]

// TTS speech — spoken phrases offset by ~100ms after their subtitle fires
const SPEECH = [
  { text: 'Hey you! Yes, you!',                           delay: 3100  },
  { text: 'You finished all fifteen questions!',          delay: 5100  },
  { text: 'Now stop studying and dance with me!',         delay: 7100  },
  { text: 'Left! Right! Shake it!',                       delay: 9700  },
  { text: "Let's go! Why are you sitting there?!",        delay: 13100 },
  { text: 'You did it! Now go celebrate! Ha ha ha ha ha!',delay: 15600 },
]

function ConfettiPiece({ i }) {
  const COLS = ['#fbbf24','#34d399','#a78bfa','#f9a8d4','#38bdf8','#fb923c','#f43f5e','#4ade80','#e879f9']
  const c = COLS[i % COLS.length]
  const x = (i / 40) * 100
  const dur = 3.5 + (i % 5) * 0.6
  const delay = (i % 7) * 0.3
  const h = (i % 3 === 0) ? 16 : 8
  return (
    <motion.div
      className="absolute pointer-events-none rounded-sm"
      style={{ background: c, width: 8, height: h, left: `${x}vw`, top: -20 }}
      animate={{ y: ['0vh', '110vh'], rotate: [0, 540 + i * 20], opacity: [1, 1, 0] }}
      transition={{ duration: dur, delay, repeat: Infinity, ease: 'linear' }}
    />
  )
}

function speak(text) {
  if (!window.speechSynthesis) return
  window.speechSynthesis.cancel()
  const utt = new SpeechSynthesisUtterance(text)
  utt.rate  = 1.1
  utt.pitch = 1.35
  utt.volume = 0.85
  const voices = window.speechSynthesis.getVoices()
  const v = voices.find(v => /samantha|karen|victoria|zira|en-US/i.test(v.name + v.lang))
         || voices.find(v => /en/i.test(v.lang))
  if (v) utt.voice = v
  window.speechSynthesis.speak(utt)
}

export default function EndShow({ onComplete, isMuted }) {
  const [elapsed, setElapsed] = useState(0)
  const [visible, setVisible] = useState(true)
  const shouldReduceMotion = useReducedMotion()
  const audioRef   = useRef(null)
  const timers     = useRef([])
  const startRef   = useRef(Date.now())
  const intervalRef = useRef(null)

  const elapsedSec = elapsed / 1000
  const phase = elapsedSec < 3 ? 'intro' : elapsedSec < 14 ? 'dance' : 'finale'
  const progress = Math.min(elapsed / TOTAL_MS, 1)

  // Current subtitle: last one whose start <= elapsed
  const activeSub = [...SUBTITLES].reverse().find(s => s.start <= elapsedSec) ?? null
  const showSub   = activeSub && elapsedSec < activeSub.end

  useEffect(() => {
    // Music
    if (!isMuted) {
      const a = new Audio(IEVAN_POLKKA)
      a.volume = 0.42
      a.play().catch(() => {})
      audioRef.current = a
    }

    // TTS queue
    if (!isMuted) {
      SPEECH.forEach(({ text, delay }) => {
        timers.current.push(setTimeout(() => speak(text), delay))
      })
    }

    // Clock
    startRef.current = Date.now()
    intervalRef.current = setInterval(() => {
      const e = Date.now() - startRef.current
      setElapsed(e)
      if (e >= TOTAL_MS) dismiss()
    }, 50)

    return cleanup
  }, []) // eslint-disable-line

  function cleanup() {
    clearInterval(intervalRef.current)
    timers.current.forEach(clearTimeout)
    timers.current = []
    if (window.speechSynthesis) window.speechSynthesis.cancel()
    if (audioRef.current) { audioRef.current.pause(); audioRef.current = null }
  }

  function dismiss() {
    cleanup()
    setVisible(false)
    setTimeout(onComplete, 500)
  }

  // Background gradient shifts with phase
  const bg = phase === 'finale'
    ? 'linear-gradient(135deg,#2d1600 0%,#3b1f00 50%,#1a0a00 100%)'
    : phase === 'dance'
    ? 'linear-gradient(135deg,#0f0a2e 0%,#1a0a3e 50%,#0a1a2e 100%)'
    : 'linear-gradient(135deg,#0f0f1a 0%,#1a0a2e 40%,#0a1a2e 100%)'

  const subtitleColor = activeSub?.style === 'dance'
    ? '#34d399'
    : activeSub?.style === 'finale'
    ? '#fbbf24'
    : '#ffffff'

  const subtitleGlow = activeSub?.style === 'dance'
    ? '0 0 20px rgba(52,211,153,0.8)'
    : activeSub?.style === 'finale'
    ? '0 0 24px rgba(251,191,36,0.9)'
    : '0 2px 8px rgba(0,0,0,0.9)'

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9998] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: bg }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* ── Confetti rain ───────────────────────────────────────── */}
          {!shouldReduceMotion && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {Array.from({ length: 40 }).map((_, i) => <ConfettiPiece key={i} i={i} />)}
            </div>
          )}

          {/* ── Ambient glow blobs ──────────────────────────────────── */}
          <motion.div className="absolute rounded-full blur-3xl pointer-events-none"
            style={{ width: 600, height: 600, top: '10%', left: '-5%',
              background: phase === 'finale' ? 'rgba(251,191,36,0.1)' : 'rgba(168,85,247,0.12)' }}
            animate={{ scale: [1, 1.4, 1], opacity: [0.08, 0.2, 0.08] }}
            transition={{ repeat: Infinity, duration: 2.8 }} />
          <motion.div className="absolute rounded-full blur-3xl pointer-events-none"
            style={{ width: 500, height: 500, bottom: '10%', right: '-5%',
              background: phase === 'finale' ? 'rgba(251,191,36,0.12)' : 'rgba(56,189,248,0.1)' }}
            animate={{ scale: [1.3, 1, 1.3], opacity: [0.08, 0.18, 0.08] }}
            transition={{ repeat: Infinity, duration: 3.2 }} />

          {/* ── Progress bar ────────────────────────────────────────── */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-white/10 z-50">
            <div className="h-full transition-all duration-100 ease-linear"
              style={{ width: `${progress * 100}%`,
                background: 'linear-gradient(90deg,#a855f7,#f43f5e,#fbbf24)' }} />
          </div>

          {/* ── Skip button ─────────────────────────────────────────── */}
          <button onClick={dismiss}
            className="absolute top-4 right-4 z-50 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest transition-all"
            style={{ color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.2)' }}
            onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.6)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)' }}
          >
            SKIP ⏭
          </button>

          {/* ── Big intro text (phase intro) ────────────────────────── */}
          <AnimatePresence>
            {phase === 'intro' && (
              <motion.p
                key="intro-text"
                className="absolute font-black uppercase tracking-widest text-center pointer-events-none z-30"
                style={{
                  top: '8%',
                  fontSize: 'clamp(2rem, 9vw, 5.5rem)',
                  color: '#fbbf24',
                  textShadow: '0 0 40px rgba(251,191,36,0.9), 0 0 80px rgba(245,158,11,0.5)',
                }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 2, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 380, damping: 22 }}
              >
                🎉 END OF TEST! 🎉
              </motion.p>
            )}
          </AnimatePresence>

          {/* ── Dancing animal ──────────────────────────────────────── */}
          <motion.div
            className="relative z-20 flex-shrink-0"
            initial={{ y: '-110vh', rotate: -20 }}
            animate={{
              y: 0,
              rotate: 0,
              scale: shouldReduceMotion ? 1 : (phase === 'dance' ? [1, 1.05, 1] : phase === 'finale' ? [1, 1.1, 1.05] : 1),
            }}
            transition={elapsed < 1200
              ? { type: 'spring', stiffness: 160, damping: 18 }
              : { scale: { repeat: Infinity, duration: 1.3, ease: 'easeInOut' } }
            }
          >
            {/* Rainbow spinning ring */}
            <div style={{ position: 'relative', padding: 5 }}>
              {!shouldReduceMotion && (
                <motion.div
                  style={{
                    position: 'absolute', inset: 0, borderRadius: 28,
                    background: 'conic-gradient(from 0deg,#a855f7,#f43f5e,#fbbf24,#34d399,#38bdf8,#a855f7)',
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 2.5, ease: 'linear' }}
                />
              )}
              <div
                className="relative overflow-hidden"
                style={{
                  borderRadius: 24,
                  width: 'min(58vh, 72vw)',
                  height: 'min(58vh, 72vw)',
                  boxShadow: '0 0 60px rgba(168,85,247,0.35), 0 0 120px rgba(251,191,36,0.15)',
                  background: '#000',
                }}
              >
                <img
                  src="https://media1.tenor.com/m/od5yzavX5MQAAAAd/dancing-cat-dancing.gif"
                  alt="Dancing orange cat"
                  className="w-full h-full object-cover"
                  style={{ transform: 'scale(1.08)' }}
                  onError={e => { e.currentTarget.style.display = 'none' }}
                />
                {/* Emoji fallback rendered underneath — hidden when img loads */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-900 to-indigo-900 -z-10">
                  <span style={{ fontSize: 'clamp(5rem, 20vw, 10rem)' }}>😸</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Subtitle bar ────────────────────────────────────────── */}
          <div className="absolute bottom-10 left-4 right-4 flex justify-center z-40 pointer-events-none">
            <AnimatePresence mode="wait">
              {showSub && activeSub && (
                <motion.span
                  key={activeSub.text}
                  className="inline-block text-center font-black uppercase tracking-wide"
                  style={{
                    fontSize: activeSub.style === 'hero'
                      ? 'clamp(1.4rem, 5.5vw, 3rem)'
                      : activeSub.style === 'dance'
                      ? 'clamp(1.3rem, 5vw, 2.5rem)'
                      : 'clamp(1rem, 3.8vw, 2rem)',
                    color: subtitleColor,
                    textShadow: subtitleGlow,
                    background: 'rgba(0,0,0,0.72)',
                    border: '2px solid rgba(255,255,255,0.12)',
                    backdropFilter: 'blur(8px)',
                    padding: '0.6em 1.2em',
                    borderRadius: 20,
                    maxWidth: '88vw',
                  }}
                  initial={{ opacity: 0, y: 18, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                >
                  {activeSub.text}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          {/* ── Finale burst overlay ────────────────────────────────── */}
          <AnimatePresence>
            {phase === 'finale' && elapsedSec >= 18 && (
              <motion.div
                className="absolute inset-0 flex items-center justify-center z-50 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className="text-center px-8 py-5 rounded-3xl"
                  style={{
                    background: 'rgba(0,0,0,0.65)',
                    backdropFilter: 'blur(14px)',
                    border: '2px solid rgba(251,191,36,0.4)',
                    boxShadow: '0 0 60px rgba(251,191,36,0.3)',
                  }}
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <p className="font-black uppercase leading-none"
                    style={{
                      fontSize: 'clamp(2rem, 8vw, 4.5rem)',
                      color: '#fbbf24',
                      textShadow: '0 0 40px rgba(251,191,36,0.9)',
                    }}>
                    YOU SURVIVED! 🏆
                  </p>
                  <p className="mt-2 font-bold text-white/60 uppercase tracking-widest text-sm sm:text-base">
                    ALL 15 QUESTIONS CONQUERED
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
