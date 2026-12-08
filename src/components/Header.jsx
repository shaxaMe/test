import { motion } from 'framer-motion'
import { Brain, Home, Volume2, VolumeX } from 'lucide-react'
import { useState } from 'react'
import ConfirmModal from './ConfirmModal'

export default function Header({ view, answeredCount, totalQuestions, isMuted, onToggleMute, onGoHome }) {
  const [showConfirm, setShowConfirm] = useState(false)

  const handleHomeClick = () => {
    if (view === 'quiz') {
      setShowConfirm(true)
    } else {
      onGoHome()
    }
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <motion.button
            onClick={handleHomeClick}
            className="flex items-center gap-2 group"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md group-hover:shadow-indigo-200 transition-shadow">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-slate-800 leading-tight">Assessment Mastery</p>
              <p className="text-xs text-slate-400 leading-tight">Learn. Play. Improve.</p>
            </div>
          </motion.button>

          <div className="flex items-center gap-3">
            {view === 'quiz' && (
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 rounded-full">
                  <span className="text-xs font-semibold text-indigo-700">
                    {answeredCount}/{totalQuestions}
                  </span>
                  <span className="text-xs text-indigo-400">answered</span>
                </div>
              </div>
            )}

            <motion.button
              onClick={onToggleMute}
              className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-slate-500" />
              ) : (
                <Volume2 className="w-4 h-4 text-slate-500" />
              )}
            </motion.button>

            {view !== 'home' && (
              <motion.button
                onClick={handleHomeClick}
                className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                title="Go Home"
              >
                <Home className="w-4 h-4 text-slate-500" />
              </motion.button>
            )}
          </div>
        </div>
      </header>

      <ConfirmModal
        isOpen={showConfirm}
        onConfirm={() => { setShowConfirm(false); onGoHome() }}
        onCancel={() => setShowConfirm(false)}
      />
    </>
  )
}
