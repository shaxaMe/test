import { useCallback, useEffect, useReducer, useState } from 'react'
import { questions } from '../data/questions'
import { correctMemes, incorrectMemes } from '../data/memes'

const STORAGE_KEY = 'assessment-mastery-state'

const initialState = {
  answers: {},
  currentIndex: 0,
  quizStarted: false,
  quizFinished: false,
  memeSelections: {},
  isMuted: false,
}

function getMemeForQuestion(index, isCorrect) {
  if (isCorrect) return correctMemes[index % correctMemes.length]
  return incorrectMemes[index % incorrectMemes.length]
}

function reducer(state, action) {
  switch (action.type) {
    case 'RESTORE':
      return { ...initialState, ...action.payload }

    case 'START_QUIZ':
      return { ...state, quizStarted: true, currentIndex: 0 }

    case 'SELECT_ANSWER': {
      const { index, optionId } = action
      if (state.answers[index] !== undefined) return state
      const q = questions[index]
      const isCorrect = optionId === q.correct
      const meme = getMemeForQuestion(index, isCorrect)

      return {
        ...state,
        answers: { ...state.answers, [index]: optionId },
        memeSelections: { ...state.memeSelections, [index]: meme.id },
      }
    }

    case 'GO_TO':
      return { ...state, currentIndex: action.index }

    case 'FINISH_QUIZ':
      return { ...state, quizFinished: true }

    case 'RESTART':
      return { ...initialState, isMuted: state.isMuted }

    case 'TOGGLE_MUTE':
      return { ...state, isMuted: !state.isMuted }

    default:
      return state
  }
}

export function useQuiz() {
  const [popupTrigger, setPopupTrigger] = useState(null)

  const [state, dispatch] = useReducer(reducer, initialState, (init) => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) return { ...init, ...JSON.parse(saved) }
    } catch {}
    return init
  })

  useEffect(() => {
    try {
      const { isMuted, ...rest } = state
      localStorage.setItem(STORAGE_KEY, JSON.stringify(rest))
    } catch {}
  }, [state])

  const startQuiz = useCallback(() => dispatch({ type: 'START_QUIZ' }), [])
  const restartQuiz = useCallback(() => dispatch({ type: 'RESTART' }), [])
  const toggleMute = useCallback(() => dispatch({ type: 'TOGGLE_MUTE' }), [])

  const selectAnswer = useCallback((index, optionId) => {
    if (state.answers[index] !== undefined) return
    const q = questions[index]
    const isCorrect = optionId === q.correct
    const meme = getMemeForQuestion(index, isCorrect)
    dispatch({ type: 'SELECT_ANSWER', index, optionId })
    setPopupTrigger({ triggerKey: `${index}-${Date.now()}`, meme, isCorrect })
  }, [state.answers])

  const goTo = useCallback((index) => {
    if (index >= 0 && index < questions.length) {
      dispatch({ type: 'GO_TO', index })
    }
  }, [])

  const goNext = useCallback(() => {
    if (state.currentIndex < questions.length - 1) {
      dispatch({ type: 'GO_TO', index: state.currentIndex + 1 })
    }
  }, [state.currentIndex])

  const goPrev = useCallback(() => {
    if (state.currentIndex > 0) {
      dispatch({ type: 'GO_TO', index: state.currentIndex - 1 })
    }
  }, [state.currentIndex])

  const [showEndShow, setShowEndShow] = useState(false)

  const finishQuiz = useCallback(() => setShowEndShow(true), [])
  const dismissEndShow = useCallback(() => {
    setShowEndShow(false)
    dispatch({ type: 'FINISH_QUIZ' })
  }, [])

  const correctCount = questions.filter(
    (q, i) => state.answers[i] === q.correct
  ).length
  const answeredCount = Object.keys(state.answers).length
  const percentage = Math.round((correctCount / questions.length) * 100)

  let performanceLevel
  if (percentage >= 90) performanceLevel = 'legendary'
  else if (percentage >= 75) performanceLevel = 'excellent'
  else if (percentage >= 60) performanceLevel = 'good'
  else if (percentage >= 40) performanceLevel = 'practice'
  else performanceLevel = 'memeUniversity'

  const currentQuestion = questions[state.currentIndex]
  const currentAnswer = state.answers[state.currentIndex]
  const currentMemeId = state.memeSelections[state.currentIndex]

  let currentMeme = null
  if (currentMemeId) {
    currentMeme =
      correctMemes.find((m) => m.id === currentMemeId) ||
      incorrectMemes.find((m) => m.id === currentMemeId)
  }

  const isCurrentCorrect =
    currentAnswer !== undefined &&
    currentAnswer === currentQuestion?.correct

  return {
    state,
    currentIndex: state.currentIndex,
    currentQuestion,
    currentAnswer,
    currentMeme,
    isCurrentCorrect,
    answeredCount,
    correctCount,
    incorrectCount: answeredCount - correctCount,
    percentage,
    performanceLevel,
    totalQuestions: questions.length,
    isLastQuestion: state.currentIndex === questions.length - 1,
    isFirstQuestion: state.currentIndex === 0,
    startQuiz,
    restartQuiz,
    selectAnswer,
    goTo,
    goNext,
    goPrev,
    showEndShow,
    finishQuiz,
    dismissEndShow,
    toggleMute,
    questions,
    popupTrigger,
    clearPopup: () => setPopupTrigger(null),
  }
}
