import { motion, useReducedMotion } from 'framer-motion'
import { CheckCircle, XCircle } from 'lucide-react'

const LABELS = { A: 'A', B: 'B', C: 'C', D: 'D' }

export default function AnswerOption({ option, state, onClick, index }) {
  const shouldReduceMotion = useReducedMotion()

  const baseClass =
    'relative w-full text-left rounded-2xl border-2 p-4 flex items-center gap-4 transition-all duration-200 group'

  const stateStyles = {
    idle: 'border-slate-200 bg-white hover:border-indigo-400 hover:bg-indigo-50 hover:shadow-md cursor-pointer',
    selected: 'border-indigo-500 bg-indigo-50 cursor-pointer',
    correct: 'border-emerald-500 bg-emerald-50 shadow-emerald-100 shadow-lg cursor-default',
    incorrect: 'border-red-400 bg-red-50 shadow-red-100 shadow-lg cursor-default',
    disabled: 'border-slate-100 bg-slate-50 cursor-default opacity-60',
  }

  const labelStyles = {
    idle: 'bg-slate-100 text-slate-600 group-hover:bg-indigo-500 group-hover:text-white',
    selected: 'bg-indigo-500 text-white',
    correct: 'bg-emerald-500 text-white',
    incorrect: 'bg-red-400 text-white',
    disabled: 'bg-slate-200 text-slate-400',
  }

  const shakeAnimation =
    state === 'incorrect' && !shouldReduceMotion
      ? { x: [0, -6, 6, -6, 6, -4, 4, -2, 2, 0] }
      : {}

  const bounceAnimation =
    state === 'correct' && !shouldReduceMotion
      ? { scale: [1, 1.03, 0.98, 1] }
      : {}

  return (
    <motion.button
      className={`${baseClass} ${stateStyles[state]}`}
      onClick={state === 'idle' || state === 'selected' ? onClick : undefined}
      initial={{ opacity: 0, x: -20 }}
      animate={{
        opacity: 1,
        x: 0,
        ...(state === 'incorrect' ? shakeAnimation : {}),
        ...(state === 'correct' ? bounceAnimation : {}),
      }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { delay: index * 0.08, duration: 0.3 }
      }
      whileHover={
        state === 'idle' && !shouldReduceMotion
          ? { scale: 1.01, y: -1 }
          : {}
      }
      whileTap={state === 'idle' && !shouldReduceMotion ? { scale: 0.99 } : {}}
    >
      <span
        className={`flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm transition-colors duration-200 ${labelStyles[state]}`}
      >
        {LABELS[option.id]}
      </span>

      <span
        className={`flex-1 text-sm font-medium leading-snug ${
          state === 'correct'
            ? 'text-emerald-800'
            : state === 'incorrect'
            ? 'text-red-700'
            : state === 'disabled'
            ? 'text-slate-400'
            : 'text-slate-700'
        }`}
      >
        {option.text}
      </span>

      {state === 'correct' && (
        <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
      )}
      {state === 'incorrect' && (
        <XCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
      )}
    </motion.button>
  )
}
