import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CheckSquare, ChevronRight, Flag } from 'lucide-react'
import AnswerOption from './AnswerOption'
import FeedbackPanel from './FeedbackPanel'
import ProgressBar from './ProgressBar'

function QuestionDot({ index, isCurrent, isAnswered, isCorrect, onClick }) {
  let bg = 'bg-slate-300 hover:bg-slate-400'
  if (isCurrent) bg = 'bg-indigo-500 ring-2 ring-indigo-300 ring-offset-1'
  else if (isAnswered) bg = isCorrect ? 'bg-emerald-400' : 'bg-red-400'

  return (
    <button
      onClick={onClick}
      title={`Q${index + 1}`}
      className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full flex-shrink-0 transition-all duration-200 ${bg}`}
    />
  )
}

export default function QuizCard({
  question,
  questionIndex,
  totalQuestions,
  answeredCount,
  currentAnswer,
  currentMeme,
  isCorrect,
  answers,
  questions,
  isFirstQuestion,
  isLastQuestion,
  onSelectAnswer,
  onPrev,
  onNext,
  onFinish,
  onNavigate,
}) {
  const shouldReduceMotion = useReducedMotion()
  const isAnswered = currentAnswer !== undefined

  function getOptionState(optionId) {
    if (!isAnswered) return 'idle'
    if (optionId === question.correct) return 'correct'
    if (optionId === currentAnswer) return 'incorrect'
    return 'disabled'
  }

  const questionNumber = String(questionIndex + 1).padStart(2, '0')
  const totalStr = String(totalQuestions).padStart(2, '0')

  // Split dots: questions before current | [number] | questions after current
  const leftDots = questions.slice(0, questionIndex)
  const rightDots = questions.slice(questionIndex + 1)

  return (
    <div className="py-6">
      {/* Question card */}
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          <div className="p-5 pb-0">

            {/* Header: dots on both sides of question number */}
            <div className="flex items-center gap-2 mb-4">
              {/* Left dots (prev questions) */}
              <div className="flex items-center gap-1 flex-wrap">
                {leftDots.map((_, i) => (
                  <QuestionDot
                    key={i}
                    index={i}
                    isCurrent={false}
                    isAnswered={answers[i] !== undefined}
                    isCorrect={answers[i] === questions[i]?.correct}
                    onClick={() => onNavigate(i)}
                  />
                ))}
              </div>

              {/* Question number — center anchor */}
              <div className="flex items-center gap-1.5 flex-shrink-0 px-2 py-1.5 bg-indigo-50 rounded-xl border border-indigo-100">
                <CheckSquare className="w-4 h-4 text-indigo-500" />
                <span className="text-sm font-black text-indigo-700 tracking-tight leading-none">
                  {questionNumber}
                  <span className="text-xs font-semibold text-indigo-400">/{totalStr}</span>
                </span>
              </div>

              {/* Right dots (upcoming questions) */}
              <div className="flex items-center gap-1 flex-wrap">
                {rightDots.map((_, i) => (
                  <QuestionDot
                    key={questionIndex + 1 + i}
                    index={questionIndex + 1 + i}
                    isCurrent={false}
                    isAnswered={answers[questionIndex + 1 + i] !== undefined}
                    isCorrect={answers[questionIndex + 1 + i] === questions[questionIndex + 1 + i]?.correct}
                    onClick={() => onNavigate(questionIndex + 1 + i)}
                  />
                ))}
              </div>
            </div>

            <ProgressBar current={answeredCount} total={totalQuestions} className="mb-5" />
          </div>

          <div className="px-5 pb-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={question.id}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-base sm:text-lg font-semibold text-slate-800 leading-relaxed mb-4">
                  {question.question}
                </p>

                <div className="flex flex-col gap-2.5">
                  {question.options.map((option, i) => (
                    <AnswerOption
                      key={option.id}
                      option={option}
                      state={getOptionState(option.id)}
                      onClick={() => onSelectAnswer(questionIndex, option.id)}
                      index={i}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Epic feedback stage */}
      <AnimatePresence>
        {isAnswered && currentMeme && (
          <motion.div
            className="mt-4 max-w-3xl mx-auto px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <FeedbackPanel
              isCorrect={isCorrect}
              meme={currentMeme}
              question={question}
              selectedAnswer={currentAnswer}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <div className="max-w-2xl mx-auto px-4 mt-4 flex items-center justify-between gap-3">
        <motion.button
          onClick={onPrev}
          disabled={isFirstQuestion}
          className="flex items-center gap-2 px-4 py-3 rounded-xl border-2 border-slate-200 bg-white text-slate-500 font-semibold text-sm hover:bg-slate-50 hover:border-slate-300 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm"
          whileHover={!isFirstQuestion ? { x: -2 } : {}}
          whileTap={!isFirstQuestion ? { scale: 0.97 } : {}}
        >
          <ArrowLeft className="w-4 h-4" />
          Previous
        </motion.button>

        {!isAnswered ? (
          <p className="text-xs text-slate-400 text-center">Select an answer to continue</p>
        ) : (
          <p className="text-xs text-slate-500 text-center flex items-center gap-1 font-medium">
            <ChevronRight className="w-3 h-3" />
            {isLastQuestion ? 'Ready to finish?' : 'Continue when ready'}
          </p>
        )}

        {isLastQuestion ? (
          <motion.button
            onClick={onFinish}
            disabled={!isAnswered}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-sm shadow-md shadow-indigo-200 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            whileHover={isAnswered ? { scale: 1.03 } : {}}
            whileTap={isAnswered ? { scale: 0.97 } : {}}
          >
            <Flag className="w-4 h-4" />
            Finish Quiz
          </motion.button>
        ) : (
          <motion.button
            onClick={onNext}
            disabled={!isAnswered}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-sm shadow-md shadow-indigo-200 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            whileHover={isAnswered ? { x: 2 } : {}}
            whileTap={isAnswered ? { scale: 0.97 } : {}}
          >
            Next
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        )}
      </div>
    </div>
  )
}
