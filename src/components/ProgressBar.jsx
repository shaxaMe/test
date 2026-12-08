import { motion, useReducedMotion } from 'framer-motion'

export default function ProgressBar({ current, total, className = '' }) {
  const shouldReduceMotion = useReducedMotion()
  const percentage = Math.round((current / total) * 100)

  return (
    <div className={`w-full ${className}`}>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-xs font-medium text-indigo-600">Progress</span>
        <span className="text-xs font-semibold text-indigo-700">{current}/{total} answered</span>
      </div>
      <div className="w-full h-2.5 bg-indigo-100 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.6, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
