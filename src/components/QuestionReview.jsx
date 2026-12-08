import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, ChevronUp, CheckCircle, XCircle, Minus } from 'lucide-react'
import { useState } from 'react'

function ReviewItem({ question, index, userAnswer, questions }) {
  const [open, setOpen] = useState(false)
  const correctOption = question.options.find((o) => o.id === question.correct)
  const userOption = question.options.find((o) => o.id === userAnswer)
  const isCorrect = userAnswer === question.correct
  const isAnswered = userAnswer !== undefined

  return (
    <motion.div
      className={`rounded-2xl border-2 overflow-hidden transition-colors ${
        !isAnswered
          ? 'border-slate-200'
          : isCorrect
          ? 'border-emerald-200 bg-emerald-50/30'
          : 'border-red-200 bg-red-50/30'
      }`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
    >
      <button
        className="w-full text-left px-5 py-4 flex items-start gap-3 hover:bg-slate-50/50 transition-colors"
        onClick={() => setOpen((v) => !v)}
      >
        <div className="flex-shrink-0 mt-0.5">
          {!isAnswered ? (
            <Minus className="w-5 h-5 text-slate-400" />
          ) : isCorrect ? (
            <CheckCircle className="w-5 h-5 text-emerald-500" />
          ) : (
            <XCircle className="w-5 h-5 text-red-400" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-slate-400">Q{String(index + 1).padStart(2, '0')}</span>
            {!isAnswered && (
              <span className="px-2 py-0.5 text-xs font-medium bg-slate-100 text-slate-500 rounded-full">
                Skipped
              </span>
            )}
            {isAnswered && (
              <span
                className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                  isCorrect
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-red-100 text-red-600'
                }`}
              >
                {isCorrect ? 'Correct' : 'Incorrect'}
              </span>
            )}
          </div>
          <p className="text-sm font-semibold text-slate-700 leading-snug line-clamp-2">
            {question.question}
          </p>
        </div>

        <div className="flex-shrink-0 mt-0.5">
          {open ? (
            <ChevronUp className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          )}
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-4 space-y-3 border-t border-slate-100 pt-3">
              {isAnswered && !isCorrect && userOption && (
                <div className="flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-600">
                    <span className="font-semibold text-red-600">Your answer: </span>
                    {userOption.id}. {userOption.text}
                  </p>
                </div>
              )}

              {correctOption && (
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-600">
                    <span className="font-semibold text-emerald-700">Correct answer: </span>
                    {correctOption.id}. {correctOption.text}
                  </p>
                </div>
              )}

              {question.explanation && (
                <div className="p-3 bg-indigo-50 rounded-xl border border-indigo-100">
                  <p className="text-xs text-slate-600 leading-relaxed">
                    <span className="font-semibold text-indigo-700">📚 Explanation: </span>
                    {question.explanation}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function QuestionReview({ questions, answers }) {
  return (
    <div className="space-y-3">
      {questions.map((q, i) => (
        <ReviewItem
          key={q.id}
          question={q}
          index={i}
          userAnswer={answers[i]}
          questions={questions}
        />
      ))}
    </div>
  )
}
