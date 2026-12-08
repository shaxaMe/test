import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { BookOpen, Lightbulb, Zap } from 'lucide-react'
import { useEffect, useRef } from 'react'
import AnimalMeme from './AnimalMeme'

// --- Particle systems ---

function ConfettiParticle({ delay, isCorrect }) {
  const colors = isCorrect
    ? ['#fbbf24', '#f59e0b', '#34d399', '#6ee7b7', '#a78bfa', '#f9a8d4']
    : ['#f97316', '#fb923c', '#fca5a5', '#fcd34d']
  const color = colors[Math.floor(Math.random() * colors.length)]
  const angle = Math.random() * 360
  const dist = 60 + Math.random() * 100
  const x = Math.cos((angle * Math.PI) / 180) * dist
  const y = Math.sin((angle * Math.PI) / 180) * dist - 40
  const shape = Math.random() > 0.5 ? 'rounded-full' : 'rounded-sm'
  const size = Math.random() > 0.5 ? 'w-2 h-2' : 'w-1.5 h-3'

  return (
    <motion.div
      className={`absolute ${size} ${shape} pointer-events-none`}
      style={{ backgroundColor: color, top: '50%', left: '30%' }}
      initial={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
      animate={{ opacity: 0, x, y, scale: 0.3, rotate: angle }}
      transition={{ duration: 1.0 + Math.random() * 0.5, delay, ease: 'easeOut' }}
    />
  )
}

function ImpactFlash({ isCorrect }) {
  return (
    <motion.div
      className={`absolute inset-0 pointer-events-none rounded-b-3xl ${
        isCorrect ? 'bg-amber-300' : 'bg-red-400'
      }`}
      initial={{ opacity: 0.6 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    />
  )
}

function Scanlines() {
  return (
    <div
      className="absolute inset-0 pointer-events-none opacity-5"
      style={{
        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)',
      }}
    />
  )
}

function EpicTitle({ text, isCorrect, shouldReduceMotion }) {
  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.5, y: -20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20, delay: 0.25 }}
    >
      <span
        className="block font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-widest leading-none"
        style={{
          color: isCorrect ? '#fbbf24' : '#fca5a5',
          textShadow: isCorrect
            ? '0 0 20px rgba(251,191,36,0.9), 0 0 40px rgba(245,158,11,0.5), 0 2px 4px rgba(0,0,0,0.5)'
            : '0 0 20px rgba(252,165,165,0.9), 0 0 40px rgba(239,68,68,0.5), 0 2px 4px rgba(0,0,0,0.5)',
        }}
      >
        {text}
      </span>
    </motion.div>
  )
}

function SubTitle({ text, isCorrect, shouldReduceMotion }) {
  return (
    <motion.p
      className="text-sm sm:text-base font-semibold mt-1"
      style={{ color: isCorrect ? '#86efac' : '#fdba74' }}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.4 }}
    >
      {text}
    </motion.p>
  )
}

function CorrectAnswerBadge({ option, shouldReduceMotion }) {
  if (!option) return null
  return (
    <motion.div
      className="flex items-start gap-2 mt-2 p-2 rounded-xl"
      style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      <Lightbulb className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#fbbf24' }} />
      <p className="text-xs text-slate-300 leading-snug">
        <span className="font-bold text-emerald-300">Correct: </span>
        <span className="text-white font-medium">{option.id}.</span>{' '}
        {option.text}
      </p>
    </motion.div>
  )
}

function ExplanationBox({ text, shouldReduceMotion }) {
  if (!text) return null
  return (
    <motion.div
      className="flex items-start gap-2 mt-2 p-3 rounded-xl"
      style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
    >
      <BookOpen className="w-4 h-4 mt-0.5 flex-shrink-0 text-indigo-300" />
      <p className="text-xs text-slate-300 leading-relaxed">
        <span className="font-bold text-indigo-300">Why? </span>
        {text}
      </p>
    </motion.div>
  )
}

export default function FeedbackPanel({ isCorrect, meme, question, selectedAnswer }) {
  const shouldReduceMotion = useReducedMotion()
  const ref = useRef(null)

  useEffect(() => {
    if (ref.current) {
      setTimeout(() => ref.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 150)
    }
  }, [])

  const correctOption = question?.options?.find((o) => o.id === question?.correct)

  const title = isCorrect ? meme?.victoryTitle : meme?.defeatTitle
  const subText = isCorrect ? meme?.victorySubText : meme?.defeatSubText

  const bgGradient = isCorrect
    ? 'linear-gradient(135deg, #052e16 0%, #14532d 40%, #166534 100%)'
    : 'linear-gradient(135deg, #450a0a 0%, #7f1d1d 50%, #991b1b 100%)'

  const glowColor = isCorrect ? 'rgba(74,222,128,0.6)' : 'rgba(248,113,113,0.5)'
  const borderColor = isCorrect ? 'rgba(134,239,172,0.2)' : 'rgba(252,165,165,0.2)'

  return (
    <AnimatePresence>
      <motion.div
        ref={ref}
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
        animate={
          isCorrect
            ? { opacity: 1, y: 0 }
            : { opacity: 1, y: 0, x: shouldReduceMotion ? 0 : [0, -10, 10, -8, 8, -5, 5, -2, 2, 0] }
        }
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="relative overflow-hidden rounded-2xl"
        style={{
          background: bgGradient,
          border: `1px solid ${borderColor}`,
          boxShadow: `0 0 40px ${isCorrect ? 'rgba(20,83,45,0.6)' : 'rgba(127,29,29,0.6)'}, 0 4px 20px rgba(0,0,0,0.3)`,
        }}
      >
        <Scanlines />
        <ImpactFlash isCorrect={isCorrect} />

        {/* Confetti particles */}
        {!shouldReduceMotion && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {Array.from({ length: isCorrect ? 20 : 8 }).map((_, i) => (
              <ConfettiParticle key={i} delay={i * 0.04} isCorrect={isCorrect} />
            ))}
          </div>
        )}

        {/* Corner accent glow */}
        <div
          className="absolute -top-10 -left-10 w-40 h-40 rounded-full blur-3xl pointer-events-none opacity-30"
          style={{ background: isCorrect ? '#16a34a' : '#dc2626' }}
        />
        <div
          className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full blur-3xl pointer-events-none opacity-20"
          style={{ background: isCorrect ? '#059669' : '#b91c1c' }}
        />

        {/* Stage header bar */}
        <div
          className="flex items-center gap-2 px-4 py-2"
          style={{ background: 'rgba(0,0,0,0.3)', borderBottom: `1px solid ${borderColor}` }}
        >
          <Zap className="w-3.5 h-3.5" style={{ color: isCorrect ? '#fbbf24' : '#fca5a5' }} />
          <span
            className="text-xs font-black uppercase tracking-widest"
            style={{ color: isCorrect ? '#fbbf24' : '#fca5a5' }}
          >
            {isCorrect ? '✦ Assessment Arena ✦' : '✦ Assessment Arena ✦'}
          </span>
          <Zap className="w-3.5 h-3.5" style={{ color: isCorrect ? '#fbbf24' : '#fca5a5' }} />
        </div>

        {/* Main stage content */}
        <div className="flex flex-col sm:flex-row items-center sm:items-stretch gap-4 p-4 sm:p-5">
          {/* Character zone */}
          <div className="flex flex-col items-center justify-center sm:w-48 flex-shrink-0">
            <AnimalMeme meme={meme} size="epic" glowColor={glowColor} />

            {/* Character name tag */}
            {meme?.name && (
              <motion.div
                className="mt-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
                style={{
                  background: 'rgba(0,0,0,0.4)',
                  border: `1px solid ${borderColor}`,
                  color: isCorrect ? '#86efac' : '#fca5a5',
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                {meme.name}
              </motion.div>
            )}
          </div>

          {/* Text zone */}
          <div className="flex-1 flex flex-col justify-center min-w-0">
            <EpicTitle
              text={title || (isCorrect ? 'CORRECT!' : 'INCORRECT!')}
              isCorrect={isCorrect}
              shouldReduceMotion={shouldReduceMotion}
            />

            <SubTitle
              text={subText || (isCorrect ? 'Well done!' : 'Keep trying!')}
              isCorrect={isCorrect}
              shouldReduceMotion={shouldReduceMotion}
            />

            {!isCorrect && correctOption && (
              <CorrectAnswerBadge option={correctOption} shouldReduceMotion={shouldReduceMotion} />
            )}

            <ExplanationBox text={question?.explanation} shouldReduceMotion={shouldReduceMotion} />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
