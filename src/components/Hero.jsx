import { motion, useReducedMotion } from 'framer-motion'
import { BookOpen, Clock, LayoutGrid, Play, Star, Target, Users, Zap } from 'lucide-react'

// ─── Telegram-style cat stickers ────────────────────────────────────────────
const CAT_STICKERS = [
  { emoji: '😹', x: 3,  y: 8,  rotate: -12, anim: 'bounce', size: '3.6rem', bubble: 'lmao' },
  { emoji: '😸', x: 82, y: 5,  rotate: 8,   anim: 'wiggle', size: '3.2rem', bubble: null  },
  { emoji: '🙀', x: 88, y: 42, rotate: 15,  anim: 'shake',  size: '4rem',   bubble: '?!?!' },
  { emoji: '😻', x: 1,  y: 50, rotate: -8,  anim: 'pulse',  size: '3.4rem', bubble: null  },
  { emoji: '😾', x: 76, y: 75, rotate: -18, anim: 'tilt',   size: '3rem',   bubble: 'nope'},
  { emoji: '😺', x: 10, y: 80, rotate: 10,  anim: 'float',  size: '3.8rem', bubble: 'meow'},
  { emoji: '😽', x: 55, y: 88, rotate: -6,  anim: 'spin',   size: '2.8rem', bubble: null  },
  { emoji: '🐱', x: 44, y: 2,  rotate: 5,   anim: 'nod',    size: '3.2rem', bubble: 'uwu' },
  { emoji: '😹', x: 92, y: 88, rotate: 20,  anim: 'bounce', size: '2.6rem', bubble: null  },
  { emoji: '🙀', x: 20, y: 3,  rotate: -15, anim: 'shake',  size: '2.8rem', bubble: 'bro!'},
]

const CAT_ANIMATIONS = {
  bounce: {
    animate: { y: [0, -18, 0, -10, 0],     scale: [1, 1.12, 1, 1.06, 1] },
    transition: { duration: 2.0, repeat: Infinity, ease: 'easeInOut' },
  },
  wiggle: {
    animate: { rotate: [-10, 10, -8, 8, -4, 4, 0] },
    transition: { duration: 1.4, repeat: Infinity, repeatDelay: 1.5, ease: 'easeInOut' },
  },
  shake: {
    animate: { x: [0, -10, 10, -7, 7, -4, 4, 0], rotate: [0, -6, 6, 0] },
    transition: { duration: 0.6, repeat: Infinity, repeatDelay: 2.5 },
  },
  pulse: {
    animate: { scale: [1, 1.18, 1] },
    transition: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
  },
  tilt: {
    animate: { rotate: [0, -20, 0, 15, 0] },
    transition: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' },
  },
  float: {
    animate: { y: [0, -20, 0],             rotate: [-5, 5, -5] },
    transition: { duration: 3.0, repeat: Infinity, ease: 'easeInOut' },
  },
  spin: {
    animate: { rotate: [0, 15, -15, 10, 0], scale: [1, 1.1, 1] },
    transition: { duration: 2.5, repeat: Infinity, repeatDelay: 1 },
  },
  nod: {
    animate: { rotate: [0, 12, -8, 5, 0],  y: [0, -6, 0] },
    transition: { duration: 1.6, repeat: Infinity, repeatDelay: 2 },
  },
}

function CatSticker({ cat, index, shouldReduceMotion }) {
  const anim = CAT_ANIMATIONS[cat.anim]

  return (
    <motion.div
      className="absolute pointer-events-none select-none"
      style={{ left: `${cat.x}%`, top: `${cat.y}%`, rotate: cat.rotate }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.15, type: 'spring', stiffness: 200, damping: 15 }}
    >
      <motion.div
        animate={shouldReduceMotion ? {} : anim.animate}
        transition={anim.transition}
        className="relative flex flex-col items-center gap-1"
      >
        {/* Speech bubble */}
        {cat.bubble && (
          <motion.div
            className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-black text-slate-700 bg-white/90 shadow-md border border-slate-200/60 backdrop-blur-sm"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ delay: index * 0.3 + 0.8, duration: 3, repeat: Infinity, repeatDelay: 4 }}
          >
            {cat.bubble}
          </motion.div>
        )}

        {/* Sticker bubble */}
        <div
          className="flex items-center justify-center rounded-2xl bg-white/85 backdrop-blur-sm shadow-xl border border-white/70"
          style={{
            width: `calc(${cat.size} + 1.2rem)`,
            height: `calc(${cat.size} + 1.2rem)`,
            boxShadow: '0 8px 24px rgba(0,0,0,0.12), 0 2px 6px rgba(0,0,0,0.08)',
          }}
        >
          <span style={{ fontSize: cat.size, lineHeight: 1 }}>{cat.emoji}</span>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ─── Trendy startup voices ───────────────────────────────────────────────────
const TRENDY_INTROS = [
  "No cap, quiz time fam! Let's cook!",
  "Sigma grindset activated. Quiz time, let's goooo!",
  "POV: you're about to absolutely slay this quiz. Bestie, we believe in you!",
  "Ohio rizz mode engaged. The quiz will not survive!",
  "Skibidi bop, it's quiz time! Real ones know!",
  "It's giving big brain energy today. No cap, let's go!",
  "Bussin quiz incoming! You built different, fam!",
  "W behavior detected. Quiz time hits different!",
  "Chat, we're cooking! Brain cells assemble!",
  "Lowkey this quiz is about to get cooked. Mewing activated!",
]

const START_SOUNDS = [
  'https://assets.mixkit.co/active_storage/sfx/2069/2069-preview.mp3',
  'https://assets.mixkit.co/active_storage/sfx/2018/2018-preview.mp3',
  'https://assets.mixkit.co/active_storage/sfx/270/270-preview.mp3',
  'https://assets.mixkit.co/active_storage/sfx/1263/1263-preview.mp3',
  'https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3',
]

function playStartSequence() {
  // Play a random startup sound
  const src = START_SOUNDS[Math.floor(Math.random() * START_SOUNDS.length)]
  const audio = new Audio(src)
  audio.volume = 0.35
  audio.play().catch(() => {})

  // Speak a random trendy phrase
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel()
    const phrase = TRENDY_INTROS[Math.floor(Math.random() * TRENDY_INTROS.length)]
    const utter = new SpeechSynthesisUtterance(phrase)
    utter.rate = 1.15
    utter.pitch = 1.3
    utter.volume = 0.9

    // Try to pick a fun voice
    const voices = window.speechSynthesis.getVoices()
    const fun = voices.find(v =>
      /female|zira|samantha|google us english|karen|moira/i.test(v.name)
    )
    if (fun) utter.voice = fun

    window.speechSynthesis.speak(utter)
  }
}

// ─── Shared sub-components ──────────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, color }) {
  return (
    <motion.div
      className="flex flex-col items-center gap-1.5 bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm border border-white/60 min-w-[90px]"
      whileHover={{ y: -3, scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <span className="text-lg font-black text-slate-800">{value}</span>
      <span className="text-xs text-slate-500 text-center leading-tight">{label}</span>
    </motion.div>
  )
}

function StepCard({ number, icon: Icon, title, description, color }) {
  return (
    <motion.div
      className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-sm border border-slate-100"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: number * 0.1 }}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-bold text-slate-400">STEP {number}</span>
        </div>
        <h4 className="text-sm font-bold text-slate-800 mb-0.5">{title}</h4>
        <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  )
}

// ─── Hero ────────────────────────────────────────────────────────────────────
export default function Hero({ onStart }) {
  const shouldReduceMotion = useReducedMotion()

  function handleStart() {
    playStartSequence()
    onStart()
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">

      {/* Telegram cat stickers scattered around */}
      {!shouldReduceMotion && CAT_STICKERS.map((cat, i) => (
        <CatSticker key={i} cat={cat} index={i} shouldReduceMotion={shouldReduceMotion} />
      ))}

      {/* Soft background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-pink-100/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 py-16 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold border border-indigo-200">
            <Star className="w-4 h-4 fill-indigo-500 text-indigo-500" />
            Educational Assessment Quiz
            <Star className="w-4 h-4 fill-indigo-500 text-indigo-500" />
          </span>
        </motion.div>

        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl font-black text-slate-800 leading-tight mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Assessment{' '}
          <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Mastery
          </span>
        </motion.h1>

        <motion.p
          className="text-xl sm:text-2xl text-slate-500 font-medium mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Test your knowledge. Learn from mistakes. Have fun!
        </motion.p>

        <motion.p
          className="text-base text-slate-400 max-w-xl mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Featuring funny animal memes for every answer — right or wrong, you won't stop smiling 😸
        </motion.p>

        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <StatCard icon={Target} label="Questions" value="15" color="bg-indigo-500" />
          <StatCard icon={Clock} label="Minutes" value="5–7" color="bg-purple-500" />
          <StatCard icon={Zap} label="Difficulty" value="Med" color="bg-amber-500" />
          <StatCard icon={LayoutGrid} label="Topics" value="4" color="bg-emerald-500" />
        </motion.div>

        {/* Start button */}
        <motion.button
          onClick={handleStart}
          className="relative group flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-lg font-bold rounded-2xl shadow-xl shadow-indigo-200 hover:shadow-indigo-300 transition-shadow"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          <Play className="w-6 h-6 fill-white" />
          Start Quiz
          <motion.span
            className="absolute inset-0 rounded-2xl bg-white/10"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
          />
        </motion.button>

        <motion.p
          className="mt-4 text-xs text-slate-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          No sign-up required · Progress auto-saved
        </motion.p>

        <motion.div
          className="mt-16 w-full max-w-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-sm font-semibold text-slate-400 uppercase tracking-wide">How it works</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <StepCard
              number={1}
              icon={BookOpen}
              title="Read the Question"
              description="Each question covers key educational assessment concepts."
              color="bg-indigo-500"
            />
            <StepCard
              number={2}
              icon={Target}
              title="Pick Your Answer"
              description="Choose A, B, C, or D. Get instant feedback with a funny animal meme!"
              color="bg-purple-500"
            />
            <StepCard
              number={3}
              icon={Users}
              title="See Your Results"
              description="Complete all 15 questions to unlock your performance report and score."
              color="bg-pink-500"
            />
          </div>
        </motion.div>

        <motion.div
          className="mt-12 p-6 bg-white/70 backdrop-blur-sm rounded-2xl border border-white/60 shadow-sm max-w-2xl w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-sm font-bold text-slate-700 mb-3">📚 Topics Covered</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {[
              '📁 Portfolio Assessment',
              '🎯 Project-Based Learning',
              '🪞 Self-Assessment',
              '🤝 Peer Assessment',
            ].map((topic) => (
              <span
                key={topic}
                className="px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-semibold border border-indigo-100"
              >
                {topic}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
