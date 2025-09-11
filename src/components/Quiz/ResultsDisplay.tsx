"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { QuizResults } from './QuizInterface'
import { QuizQuestion } from '@/lib/quiz-generator'

interface ResultsDisplayProps {
  results: QuizResults
  questions: QuizQuestion[]
  onRetakeQuiz: () => void
  onNewQuiz: () => void
}

export function ResultsDisplay({ results, questions, onRetakeQuiz, onNewQuiz }: ResultsDisplayProps) {
  const { score, totalQuestions, correctAnswers, timeSpent, answers } = results

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 70) return 'text-yellow-600'
    if (score >= 50) return 'text-orange-600'
    return 'text-red-600'
  }

  const getScoreEmoji = (score: number) => {
    if (score >= 90) return '🏆'
    if (score >= 70) return '🎉'
    if (score >= 50) return '👍'
    return '💪'
  }

  const getPerformanceMessage = (score: number) => {
    if (score >= 90) return 'Excellent! You have mastered this topic!'
    if (score >= 70) return 'Great job! You have a solid understanding!'
    if (score >= 50) return 'Good work! Keep learning to improve further!'
    return 'Keep practicing! Every expert was once a beginner!'
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    if (mins > 0) {
      return `${mins}m ${secs}s`
    }
    return `${secs}s`
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Results Header */}
      <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
        <CardHeader className="text-center">
          <div className="text-6xl mb-4">{getScoreEmoji(score)}</div>
          <CardTitle className="text-3xl">Quiz Complete!</CardTitle>
          <CardDescription className="text-lg">
            {getPerformanceMessage(score)}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className={`text-4xl font-bold ${getScoreColor(score)}`}>
                {score}%
              </div>
              <div className="text-sm text-gray-600">Final Score</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600">
                {correctAnswers}
              </div>
              <div className="text-sm text-gray-600">Correct Answers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600">
                {totalQuestions}
              </div>
              <div className="text-sm text-gray-600">Total Questions</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600">
                {formatTime(timeSpent)}
              </div>
              <div className="text-sm text-gray-600">Time Spent</div>
            </div>
          </div>
          
          <div className="mt-6">
            <Progress value={score} className="h-4" />
            <div className="flex justify-between text-sm text-gray-500 mt-2">
              <span>0%</span>
              <span>100%</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Results */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span>📊</span>
            <span>Question Review</span>
          </CardTitle>
          <CardDescription>
            Review your answers and learn from explanations
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {questions.map((question, index) => {
            const userAnswer = answers.find(a => a.questionId === question.id)
            const isCorrect = userAnswer?.isCorrect || false

            return (
              <div key={question.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline">Q{index + 1}</Badge>
                    <Badge 
                      variant={isCorrect ? "default" : "destructive"}
                      className={isCorrect ? "bg-green-500" : ""}
                    >
                      {isCorrect ? '✓ Correct' : '✗ Incorrect'}
                    </Badge>
                    <Badge variant="outline" className="capitalize">
                      {question.difficulty}
                    </Badge>
                  </div>
                </div>

                <h3 className="font-medium text-gray-800 mb-3">
                  {question.question}
                </h3>

                {question.imageUrl && (
                  <img
                    src={question.imageUrl}
                    alt="Question illustration"
                    className="w-full max-w-sm mx-auto mb-4 rounded border"
                  />
                )}

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  {/* User Answer */}
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">Your Answer:</h4>
                    <div className={`
                      p-3 rounded-lg border
                      ${isCorrect 
                        ? 'bg-green-50 border-green-200' 
                        : 'bg-red-50 border-red-200'
                      }
                    `}>
                      {question.type === 'multiple-choice' && question.options
                        ? question.options[userAnswer?.userAnswer as number] || 'No answer'
                        : question.type === 'true-false'
                        ? (userAnswer?.userAnswer === 1 ? 'True' : userAnswer?.userAnswer === 0 ? 'False' : 'No answer')
                        : userAnswer?.userAnswer || 'No answer'
                      }
                    </div>
                  </div>

                  {/* Correct Answer */}
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">Correct Answer:</h4>
                    <div className="p-3 rounded-lg border bg-green-50 border-green-200">
                      {question.type === 'multiple-choice' && question.options
                        ? question.options[question.correctAnswer as number]
                        : question.type === 'true-false'
                        ? (question.correctAnswer === 1 ? 'True' : 'False')
                        : question.correctAnswer
                      }
                    </div>
                  </div>
                </div>

                {/* Explanation */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <div className="flex items-start space-x-2">
                    <span className="text-blue-600 mt-1">💡</span>
                    <div>
                      <h4 className="font-medium text-blue-800 mb-1">Explanation</h4>
                      <p className="text-blue-700 text-sm leading-relaxed">
                        {question.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button
          onClick={onRetakeQuiz}
          variant="outline"
          className="px-8"
        >
          🔄 Retake Quiz
        </Button>
        <Button
          onClick={onNewQuiz}
          className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 px-8"
        >
          🎯 Take New Quiz
        </Button>
        <Button
          variant="outline"
          className="px-8"
        >
          📊 View Progress
        </Button>
      </div>

      {/* Achievement Notification */}
      {score >= 90 && (
        <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <div className="text-4xl">🏆</div>
              <h3 className="font-bold text-yellow-800">Achievement Unlocked!</h3>
              <p className="text-yellow-700 text-sm">
                Quiz Master - Scored 90% or higher on a quiz!
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}