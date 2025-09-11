"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { QuizQuestion } from '@/lib/quiz-generator'

interface QuizInterfaceProps {
  questions: QuizQuestion[]
  title: string
  timeLimit?: number
  onQuizComplete: (results: QuizResults) => void
}

export interface QuizResults {
  score: number
  totalQuestions: number
  correctAnswers: number
  timeSpent: number
  answers: Array<{
    questionId: string
    userAnswer: string | number
    correctAnswer: string | number
    isCorrect: boolean
  }>
}

export function QuizInterface({ questions, title, timeLimit, onQuizComplete }: QuizInterfaceProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [userAnswers, setUserAnswers] = useState<Array<{questionId: string, answer: string | number}>>([])
  const [selectedAnswer, setSelectedAnswer] = useState<string | number | null>(null)
  const [timeRemaining, setTimeRemaining] = useState(timeLimit ? timeLimit * 60 : null) // Convert to seconds
  const [quizStartTime] = useState(Date.now())
  const [showExplanation, setShowExplanation] = useState(false)
  const [isAnswered, setIsAnswered] = useState(false)

  const currentQuestion = questions[currentQuestionIndex]
  const isLastQuestion = currentQuestionIndex === questions.length - 1

  // Timer effect
  useEffect(() => {
    if (!timeRemaining) return

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev && prev <= 1) {
          // Time's up - auto-submit quiz
          handleQuizComplete()
          return 0
        }
        return prev ? prev - 1 : null
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [timeRemaining])

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleAnswerSelect = (answer: string | number) => {
    if (isAnswered) return
    setSelectedAnswer(answer)
  }

  const handleAnswerSubmit = () => {
    if (selectedAnswer === null) return

    const newAnswer = {
      questionId: currentQuestion.id,
      answer: selectedAnswer
    }

    setUserAnswers(prev => [...prev.filter(a => a.questionId !== currentQuestion.id), newAnswer])
    setIsAnswered(true)
    setShowExplanation(true)
  }

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      handleQuizComplete()
    } else {
      setCurrentQuestionIndex(prev => prev + 1)
      setSelectedAnswer(null)
      setShowExplanation(false)
      setIsAnswered(false)
    }
  }

  const handleQuizComplete = () => {
    const timeSpent = Math.round((Date.now() - quizStartTime) / 1000)
    const results: QuizResults = {
      score: 0,
      totalQuestions: questions.length,
      correctAnswers: 0,
      timeSpent,
      answers: []
    }

    // Calculate results
    questions.forEach(question => {
      const userAnswer = userAnswers.find(a => a.questionId === question.id)
      const isCorrect = userAnswer ? userAnswer.answer === question.correctAnswer : false
      
      results.answers.push({
        questionId: question.id,
        userAnswer: userAnswer?.answer || '',
        correctAnswer: question.correctAnswer,
        isCorrect
      })

      if (isCorrect) {
        results.correctAnswers++
      }
    })

    results.score = Math.round((results.correctAnswers / results.totalQuestions) * 100)
    onQuizComplete(results)
  }

  const getProgressPercentage = () => {
    return ((currentQuestionIndex + (isAnswered ? 1 : 0)) / questions.length) * 100
  }

  const getAnswerStatus = (answer: string | number) => {
    if (!showExplanation) return 'default'
    if (answer === currentQuestion.correctAnswer) return 'correct'
    if (answer === selectedAnswer && answer !== currentQuestion.correctAnswer) return 'incorrect'
    return 'default'
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Quiz Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl">{title}</CardTitle>
              <div className="flex items-center space-x-4 mt-2">
                <Badge variant="outline">
                  Question {currentQuestionIndex + 1} of {questions.length}
                </Badge>
                <Badge variant="outline" className="capitalize">
                  {currentQuestion.difficulty}
                </Badge>
                <Badge variant="outline" className="capitalize">
                  {currentQuestion.category}
                </Badge>
              </div>
            </div>
            {timeRemaining && (
              <div className="text-right">
                <div className="text-2xl font-mono font-bold text-blue-600">
                  {formatTime(timeRemaining)}
                </div>
                <div className="text-sm text-gray-500">Time Remaining</div>
              </div>
            )}
          </div>
          <Progress value={getProgressPercentage()} className="mt-4" />
        </CardHeader>
      </Card>

      {/* Question */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg leading-relaxed">
            {currentQuestion.question}
          </CardTitle>
          {currentQuestion.imageUrl && (
            <div className="mt-4">
              <img
                src={currentQuestion.imageUrl}
                alt="Question illustration"
                className="w-full max-w-md mx-auto rounded-lg border"
              />
            </div>
          )}
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Multiple Choice Options */}
          {currentQuestion.type === 'multiple-choice' && currentQuestion.options && (
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => {
                const status = getAnswerStatus(index)
                return (
                  <button
                    key={index}
                    className={`
                      w-full p-4 text-left rounded-lg border-2 transition-all duration-200
                      ${selectedAnswer === index 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }
                      ${status === 'correct' ? 'border-green-500 bg-green-50' : ''}
                      ${status === 'incorrect' ? 'border-red-500 bg-red-50' : ''}
                      ${isAnswered ? 'cursor-not-allowed' : 'cursor-pointer'}
                    `}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={isAnswered}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`
                        w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-bold
                        ${selectedAnswer === index 
                          ? 'border-blue-500 bg-blue-500 text-white' 
                          : 'border-gray-300'
                        }
                        ${status === 'correct' ? 'border-green-500 bg-green-500 text-white' : ''}
                        ${status === 'incorrect' ? 'border-red-500 bg-red-500 text-white' : ''}
                      `}>
                        {String.fromCharCode(65 + index)}
                      </div>
                      <span className="flex-1">{option}</span>
                      {status === 'correct' && <span className="text-green-600">✓</span>}
                      {status === 'incorrect' && <span className="text-red-600">✗</span>}
                    </div>
                  </button>
                )
              })}
            </div>
          )}

          {/* True/False Options */}
          {currentQuestion.type === 'true-false' && (
            <div className="flex space-x-4">
              {[
                { label: 'True', value: 1 },
                { label: 'False', value: 0 }
              ].map((option) => {
                const status = getAnswerStatus(option.value)
                return (
                  <button
                    key={option.value}
                    className={`
                      flex-1 p-4 rounded-lg border-2 transition-all duration-200
                      ${selectedAnswer === option.value
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }
                      ${status === 'correct' ? 'border-green-500 bg-green-50' : ''}
                      ${status === 'incorrect' ? 'border-red-500 bg-red-50' : ''}
                      ${isAnswered ? 'cursor-not-allowed' : 'cursor-pointer'}
                    `}
                    onClick={() => handleAnswerSelect(option.value)}
                    disabled={isAnswered}
                  >
                    <div className="text-center">
                      <div className="text-lg font-semibold">{option.label}</div>
                      {status === 'correct' && <span className="text-green-600">✓ Correct</span>}
                      {status === 'incorrect' && <span className="text-red-600">✗ Incorrect</span>}
                    </div>
                  </button>
                )
              })}
            </div>
          )}

          {/* Explanation */}
          {showExplanation && (
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="pt-4">
                <div className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">💡</span>
                  <div>
                    <h4 className="font-semibold text-blue-800 mb-1">Explanation</h4>
                    <p className="text-blue-700 text-sm leading-relaxed">
                      {currentQuestion.explanation}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="flex justify-between items-center pt-4">
            <div>
              {currentQuestionIndex > 0 && !showExplanation && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setCurrentQuestionIndex(prev => prev - 1)
                    setSelectedAnswer(null)
                    setShowExplanation(false)
                    setIsAnswered(false)
                  }}
                >
                  ← Previous
                </Button>
              )}
            </div>

            <div className="flex space-x-3">
              {!isAnswered && selectedAnswer !== null && (
                <Button
                  onClick={handleAnswerSubmit}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  Submit Answer
                </Button>
              )}

              {showExplanation && (
                <Button
                  onClick={handleNextQuestion}
                  className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700"
                >
                  {isLastQuestion ? 'Complete Quiz' : 'Next Question →'}
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}