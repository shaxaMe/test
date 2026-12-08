import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { CheckCircle, ChevronDown, ChevronUp, Home, RotateCcw, XCircle, Zap } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import catVideo from '../assets/Cat Dancing to Beethoven for presentation.mp4'
import { resultMemes } from '../data/memes'
import AnimalMeme from './AnimalMeme'
import QuestionReview from './QuestionReview'

const PERFORMANCE = {
  legendary: {
    label: 'Legendary Genius',
    icon: '🏆',
    description: "You've mastered educational assessment! Perfect performance!",
  },
  excellent: {
    label: 'Excellent Work',
    icon: '🔥',
    description: 'Outstanding performance! You clearly understand assessment methods.',
  },
  good: {
    label: 'Good Job',
    icon: '👏',
    description: "Solid knowledge! A little more practice and you'll be an expert.",
  },
  practice: {
    label: 'Keep Practicing',
    icon: '💪',
    description: 'Good effort! Review the explanations to strengthen your understanding.',
  },
  memeUniversity: {
    label: 'Meme University',
    icon: '😂',
    description: "Don't worry — every genius starts somewhere! Review and try again!",
  },
}

function Scanlines() {
  return (
    <div
      className="absolute inset-0 pointer-events-none opacity-5"
      style={{
        backgroundImage:
          'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)',
      }}
    />
  )
}

function FloatingParticle({ delay, accentColor }) {
  const x = (Math.random() - 0.5) * 300
  const y = -100 - Math.random() * 200
  return (
    <motion.div
      className="absolute w-2 h-2 rounded-full pointer-events-none"
      style={{ backgroundColor: accentColor, left: `${20 + Math.random() * 60}%`, top: '60%' }}
      initial={{ opacity: 0.9, x: 0, y: 0, scale: 1 }}
      animate={{ opacity: 0, x, y, scale: 0.3 }}
      transition={{ duration: 1.5 + Math.random() * 1, delay, ease: 'easeOut' }}
    />
  )
}

function CircularProgress({ percentage, accentColor }) {
  const shouldReduceMotion = useReducedMotion()
  const radius = 70
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (percentage / 100) * circumference

  return (
    <div className="relative w-44 h-44 mx-auto">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
        <circle cx="80" cy="80" r={radius} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="12" />
        <motion.circle
          cx="80" cy="80" r={radius}
          fill="none"
          stroke={accentColor}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 1.8, ease: 'easeOut', delay: 0.5 }}
          style={{ filter: `drop-shadow(0 0 8px ${accentColor})` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          className="text-4xl font-black leading-none"
          style={{ color: accentColor, textShadow: `0 0 20px ${accentColor}` }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, type: 'spring', stiffness: 200 }}
        >
          {percentage}%
        </motion.span>
        <span className="text-xs font-medium mt-1" style={{ color: 'rgba(255,255,255,0.5)' }}>Score</span>
      </div>
    </div>
  )
}

export default function ResultsDashboard({
  percentage,
  correctCount,
  incorrectCount,
  totalQuestions,
  performanceLevel,
  questions,
  answers,
  onRetry,
  onHome,
}) {
  const [showReview, setShowReview] = useState(false)
  const [showCatModal, setShowCatModal] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const perf = PERFORMANCE[performanceLevel]
  const rm = resultMemes[performanceLevel]

  return (
    <div className="min-h-screen" style={{ background: `linear-gradient(160deg, ${rm.bgFrom} 0%, ${rm.bgTo} 100%)` }}>
      {/* Epic victory stage — top section */}
      <div className="relative overflow-hidden">
        <Scanlines />

        {/* Background glow blobs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ background: rm.accentColor }} />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full blur-3xl opacity-15 pointer-events-none"
          style={{ background: rm.accentColor }} />

        {/* Floating particles */}
        {!shouldReduceMotion && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {Array.from({ length: 24 }).map((_, i) => (
              <FloatingParticle key={i} delay={0.5 + i * 0.08} accentColor={rm.accentColor} />
            ))}
          </div>
        )}

        {/* Header bar */}
        <div className="flex items-center justify-center gap-3 py-3"
          style={{ background: 'rgba(0,0,0,0.3)', borderBottom: `1px solid rgba(255,255,255,0.1)` }}>
          <Zap className="w-4 h-4" style={{ color: rm.accentColor }} />
          <span className="text-sm font-black uppercase tracking-widest"
            style={{ color: rm.accentColor, textShadow: `0 0 12px ${rm.accentColor}` }}>
            Assessment Arena — Final Results
          </span>
          <Zap className="w-4 h-4" style={{ color: rm.accentColor }} />
        </div>

        {/* Victory content */}
        <div className="max-w-4xl mx-auto px-4 py-10">
          <div className="flex flex-col lg:flex-row items-center gap-8">

            {/* Champion character */}
            <motion.div
              className="flex flex-col items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <AnimalMeme
                meme={{ ...rm, entrance: rm.entrance }}
                size="champion"
                glowColor={rm.accentColor}
              />
              <motion.div
                className="mt-3 px-4 py-1.5 rounded-full text-sm font-black uppercase tracking-widest"
                style={{
                  background: 'rgba(0,0,0,0.4)',
                  border: `1px solid ${rm.accentColor}30`,
                  color: rm.accentColor,
                  textShadow: `0 0 10px ${rm.accentColor}`,
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                {perf.icon} {perf.label}
              </motion.div>
            </motion.div>

            {/* Score + stats */}
            <div className="flex-1 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
              >
                <span
                  className="block text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-widest leading-none"
                  style={{
                    color: rm.accentColor,
                    textShadow: `0 0 30px ${rm.accentColor}, 0 0 60px ${rm.accentColor}60, 0 2px 4px rgba(0,0,0,0.5)`,
                  }}
                >
                  {rm.title}
                </span>
              </motion.div>

              <motion.p
                className="mt-3 text-base sm:text-lg font-medium"
                style={{ color: 'rgba(255,255,255,0.7)' }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                {rm.subtitle}
              </motion.p>

              <motion.div
                className="mt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <CircularProgress percentage={percentage} accentColor={rm.accentColor} />
              </motion.div>

              {/* Stats row */}
              <motion.div
                className="flex justify-center lg:justify-start gap-4 mt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                {[
                  { icon: <CheckCircle className="w-5 h-5" />, label: 'Correct', value: correctCount, color: '#34d399' },
                  { icon: <XCircle className="w-5 h-5" />, label: 'Incorrect', value: incorrectCount, color: '#f87171' },
                  { icon: <span className="text-lg">📋</span>, label: 'Total', value: totalQuestions, color: 'rgba(255,255,255,0.7)' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center px-5 py-4 rounded-2xl"
                    style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)' }}
                  >
                    <span style={{ color: stat.color }}>{stat.icon}</span>
                    <span className="text-2xl font-black mt-1" style={{ color: stat.color }}>
                      {stat.value}
                    </span>
                    <span className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{stat.label}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Action buttons + review — light section below */}
      <div className="bg-slate-50">
        <div className="max-w-2xl mx-auto px-4 py-8">
          <motion.div
            className="flex flex-col sm:flex-row gap-3 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
          >
            <motion.button
              onClick={onRetry}
              className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl border-2 border-indigo-200 text-indigo-600 font-bold text-sm bg-white hover:bg-indigo-50 transition-colors shadow-sm"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <RotateCcw className="w-4 h-4" />
              Retry Quiz
            </motion.button>

            <motion.button
              onClick={onHome}
              className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-sm shadow-md shadow-indigo-200"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Home className="w-4 h-4" />
              Back to Home
            </motion.button>

            <motion.button
              onClick={() => setShowCatModal(true)}
              className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-sm shadow-md"
              style={{ background: 'linear-gradient(135deg,#f43f5e,#fb923c)', color: '#fff', boxShadow: '0 4px 20px rgba(244,63,94,0.35)' }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              🎉 Thank You!
            </motion.button>
          </motion.div>

          {/* ── Thank You cat modal ───────────────────────────────── */}
          <AnimatePresence>
            {showCatModal && (
              <motion.div
                className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
                style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(6px)' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowCatModal(false)}
              >
                <motion.div
                  className="relative w-full max-w-lg rounded-3xl overflow-hidden"
                  style={{ background: '#0f0a1e', boxShadow: '0 0 80px rgba(244,63,94,0.4), 0 0 0 2px rgba(244,63,94,0.3)' }}
                  initial={{ scale: 0.7, opacity: 0, y: 40 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  onClick={e => e.stopPropagation()}
                >
                  {/* Header */}
                  <div className="flex items-center justify-between px-5 py-3" style={{ borderBottom: '1px solid rgba(244,63,94,0.2)' }}>
                    <span className="font-black text-sm uppercase tracking-widest" style={{ color: '#fb923c' }}>
                      🎵 THANK YOU FOR TAKING THE QUIZ! 🎵
                    </span>
                    <button
                      onClick={() => setShowCatModal(false)}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all font-bold text-lg leading-none"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Video */}
                  <video
                    src={catVideo}
                    autoPlay
                    loop
                    playsInline
                    className="w-full"
                    style={{ display: 'block', maxHeight: '70vh', objectFit: 'contain', background: '#000' }}
                  />

                  {/* Footer */}
                  <div className="px-5 py-3 text-center" style={{ background: 'rgba(0,0,0,0.4)' }}>
                    <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.35)' }}>
                      tap anywhere outside to close
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
          >
            <button
              onClick={() => setShowReview((v) => !v)}
              className="w-full flex items-center justify-between p-5 bg-white rounded-2xl border-2 border-slate-200 hover:border-indigo-300 transition-colors font-semibold text-slate-700 shadow-sm"
            >
              <span className="flex items-center gap-2">📖 Review All Answers</span>
              {showReview ? (
                <ChevronUp className="w-5 h-5 text-slate-400" />
              ) : (
                <ChevronDown className="w-5 h-5 text-slate-400" />
              )}
            </button>

            {showReview && (
              <motion.div
                className="mt-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <QuestionReview questions={questions} answers={answers} />
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
