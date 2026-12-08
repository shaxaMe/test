import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import AnimalMemePopup from './components/AnimalMemePopup'
import EndShow from './components/EndShow'
import Header from './components/Header'
import Hero from './components/Hero'
import QuizCard from './components/QuizCard'
import ResultsDashboard from './components/ResultsDashboard'
import { useBackgroundMusic } from './hooks/useBackgroundMusic'
import { useQuiz } from './hooks/useQuiz'

const SOUND_CORRECT = 'https://assets.mixkit.co/active_storage/sfx/2018/2018-preview.mp3'
const SOUND_WRONG = 'https://assets.mixkit.co/active_storage/sfx/2955/2955-preview.mp3'
const SOUND_FINISH = 'https://assets.mixkit.co/active_storage/sfx/1434/1434-preview.mp3'

export default function App() {
  const quiz = useQuiz()
  const prevAnsweredRef = useRef(quiz.answeredCount)
  const prevFinishedRef = useRef(quiz.state.quizFinished)

  useEffect(() => {
    const prevAnswered = prevAnsweredRef.current
    const newAnswer = quiz.answeredCount > prevAnswered

    if (newAnswer && !quiz.state.isMuted) {
      const audio = new Audio(quiz.isCurrentCorrect ? SOUND_CORRECT : SOUND_WRONG)
      audio.volume = 0.3
      audio.play().catch(() => {})
    }
    prevAnsweredRef.current = quiz.answeredCount
  }, [quiz.answeredCount])

  useEffect(() => {
    if (!prevFinishedRef.current && quiz.state.quizFinished && !quiz.state.isMuted) {
      const audio = new Audio(SOUND_FINISH)
      audio.volume = 0.3
      audio.play().catch(() => {})
    }
    prevFinishedRef.current = quiz.state.quizFinished
  }, [quiz.state.quizFinished])

  const view = quiz.state.quizFinished
    ? 'results'
    : quiz.state.quizStarted
    ? 'quiz'
    : 'home'

  const winLevels = ['legendary', 'excellent', 'good']
  const bgTrack = view === 'home'
    ? 'home'
    : view === 'quiz'
    ? 'quiz'
    : winLevels.includes(quiz.performanceLevel)
    ? 'resultsWin'
    : 'resultsLose'

  useBackgroundMusic(bgTrack, quiz.state.isMuted)

  return (
    <div className="min-h-screen bg-slate-50 overflow-x-hidden">
      <Header
        view={view}
        answeredCount={quiz.answeredCount}
        totalQuestions={quiz.totalQuestions}
        isMuted={quiz.state.isMuted}
        onToggleMute={quiz.toggleMute}
        onGoHome={quiz.restartQuiz}
      />

      <AnimatePresence mode="wait">
        {view === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Hero onStart={quiz.startQuiz} />
          </motion.div>
        )}

        {view === 'quiz' && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <QuizCard
              question={quiz.currentQuestion}
              questionIndex={quiz.currentIndex}
              totalQuestions={quiz.totalQuestions}
              answeredCount={quiz.answeredCount}
              currentAnswer={quiz.currentAnswer}
              currentMeme={quiz.currentMeme}
              isCorrect={quiz.isCurrentCorrect}
              answers={quiz.state.answers}
              questions={quiz.questions}
              isFirstQuestion={quiz.isFirstQuestion}
              isLastQuestion={quiz.isLastQuestion}
              onSelectAnswer={quiz.selectAnswer}
              onPrev={quiz.goPrev}
              onNext={quiz.goNext}
              onFinish={quiz.finishQuiz}
              onNavigate={quiz.goTo}
            />
          </motion.div>
        )}

        {view === 'results' && (
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <ResultsDashboard
              percentage={quiz.percentage}
              correctCount={quiz.correctCount}
              incorrectCount={quiz.incorrectCount}
              totalQuestions={quiz.totalQuestions}
              performanceLevel={quiz.performanceLevel}
              questions={quiz.questions}
              answers={quiz.state.answers}
              onRetry={quiz.restartQuiz}
              onHome={quiz.restartQuiz}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* End-of-test show — fires before results, sits above everything */}
      {quiz.showEndShow && (
        <EndShow onComplete={quiz.dismissEndShow} isMuted={quiz.state.isMuted} />
      )}

      {/* Per-question meme popup */}
      <AnimatePresence>
        {quiz.popupTrigger && (
          <AnimalMemePopup
            key={quiz.popupTrigger.triggerKey}
            triggerKey={quiz.popupTrigger.triggerKey}
            meme={quiz.popupTrigger.meme}
            isCorrect={quiz.popupTrigger.isCorrect}
            onDismiss={quiz.clearPopup}
            isMuted={quiz.state.isMuted}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
