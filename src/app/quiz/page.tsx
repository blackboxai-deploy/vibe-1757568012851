"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { QuizGenerator, Quiz } from '@/lib/quiz-generator'
import { QuizInterface, QuizResults } from '@/components/Quiz/QuizInterface'
import { ResultsDisplay } from '@/components/Quiz/ResultsDisplay'
import { useProgress } from '@/hooks/use-progress'

type QuizState = 'setup' | 'taking' | 'completed'

export default function QuizPage() {
  const [quizState, setQuizState] = useState<QuizState>('setup')
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null)
  const [quizResults, setQuizResults] = useState<QuizResults | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>('random')
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('mixed')
  const [questionCount, setQuestionCount] = useState<number>(5)

  const { addQuizResult } = useProgress()

  const categories = QuizGenerator.getAvailableCategories()
  const difficulties = QuizGenerator.getAvailableDifficulties()

  const handleStartQuiz = () => {
    const quiz = QuizGenerator.generateQuiz(
      selectedCategory as any,
      selectedDifficulty as any,
      questionCount
    )
    setCurrentQuiz(quiz)
    setQuizState('taking')
  }

  const handleQuizComplete = (results: QuizResults) => {
    setQuizResults(results)
    setQuizState('completed')
    
    // Update user progress
    addQuizResult(results.correctAnswers, results.totalQuestions)
  }

  const handleRetakeQuiz = () => {
    if (currentQuiz) {
      // Regenerate quiz with same parameters to get different questions
      const newQuiz = QuizGenerator.generateQuiz(
        selectedCategory as any,
        selectedDifficulty as any,
        questionCount
      )
      setCurrentQuiz(newQuiz)
      setQuizState('taking')
      setQuizResults(null)
    }
  }

  const handleNewQuiz = () => {
    setQuizState('setup')
    setCurrentQuiz(null)
    setQuizResults(null)
  }

  if (quizState === 'taking' && currentQuiz) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <Button
            variant="outline"
            onClick={handleNewQuiz}
            className="mb-4"
          >
            ← Back to Quiz Setup
          </Button>
        </div>
        
        <QuizInterface
          questions={currentQuiz.questions}
          title={currentQuiz.title}
          timeLimit={currentQuiz.timeLimit}
          onQuizComplete={handleQuizComplete}
        />
      </div>
    )
  }

  if (quizState === 'completed' && quizResults && currentQuiz) {
    return (
      <div className="space-y-6">
        <ResultsDisplay
          results={quizResults}
          questions={currentQuiz.questions}
          onRetakeQuiz={handleRetakeQuiz}
          onNewQuiz={handleNewQuiz}
        />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          Plant Biology Quiz
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Test your knowledge of plant biology with our AI-generated questions. 
          Choose your preferred topic and difficulty level to get started.
        </p>
      </div>

      {/* Quiz Features */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="text-center">
          <CardHeader className="pb-3">
            <div className="text-3xl mb-2">🎯</div>
            <CardTitle className="text-lg">Adaptive Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-sm">
              AI-generated questions that adapt to your chosen difficulty level
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader className="pb-3">
            <div className="text-3xl mb-2">⏱️</div>
            <CardTitle className="text-lg">Timed Challenges</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-sm">
              Test your knowledge under time pressure with optional timers
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader className="pb-3">
            <div className="text-3xl mb-2">💡</div>
            <CardTitle className="text-lg">Instant Feedback</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-sm">
              Learn from detailed explanations after each question
            </CardDescription>
          </CardContent>
        </Card>
      </div>

      {/* Quiz Setup */}
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span>⚙️</span>
            <span>Quiz Settings</span>
          </CardTitle>
          <CardDescription>
            Customize your quiz experience by selecting your preferred options
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Category Selection */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              Quiz Category
            </label>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Difficulty Selection */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              Difficulty Level
            </label>
            <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
              <SelectTrigger>
                <SelectValue placeholder="Select difficulty" />
              </SelectTrigger>
              <SelectContent>
                {difficulties.map((difficulty) => (
                  <SelectItem key={difficulty.value} value={difficulty.value}>
                    {difficulty.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Question Count */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              Number of Questions
            </label>
            <div className="flex space-x-2">
              {[3, 5, 8, 10].map((count) => (
                <Button
                  key={count}
                  variant={questionCount === count ? "default" : "outline"}
                  size="sm"
                  onClick={() => setQuestionCount(count)}
                  className="flex-1"
                >
                  {count}
                </Button>
              ))}
            </div>
          </div>

          {/* Quiz Preview */}
          <Card className="bg-gray-50">
            <CardContent className="pt-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-600">Category:</span>
                  <div className="mt-1">
                    <Badge variant="outline">
                      {categories.find(c => c.value === selectedCategory)?.label}
                    </Badge>
                  </div>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Difficulty:</span>
                  <div className="mt-1">
                    <Badge variant="outline">
                      {difficulties.find(d => d.value === selectedDifficulty)?.label}
                    </Badge>
                  </div>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Questions:</span>
                  <div className="mt-1">
                    <Badge variant="outline">{questionCount}</Badge>
                  </div>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Estimated Time:</span>
                  <div className="mt-1">
                    <Badge variant="outline">{Math.max(questionCount * 1.5, 5)} minutes</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Start Quiz Button */}
          <Button
            onClick={handleStartQuiz}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-lg py-6"
          >
            🚀 Start Quiz
          </Button>
        </CardContent>
      </Card>

      {/* Quick Start Options */}
      <div className="text-center space-y-4">
        <h3 className="text-lg font-semibold text-gray-700">Quick Start</h3>
        <div className="flex flex-wrap justify-center gap-3">
          <Button
            variant="outline"
            onClick={() => {
              setSelectedCategory('random')
              setSelectedDifficulty('easy')
              setQuestionCount(3)
              setTimeout(handleStartQuiz, 100)
            }}
          >
            🌱 Beginner Quiz (3 questions)
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setSelectedCategory('anatomy')
              setSelectedDifficulty('medium')
              setQuestionCount(5)
              setTimeout(handleStartQuiz, 100)
            }}
          >
            🔬 Plant Anatomy (5 questions)
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setSelectedCategory('random')
              setSelectedDifficulty('hard')
              setQuestionCount(8)
              setTimeout(handleStartQuiz, 100)
            }}
          >
            🏆 Expert Challenge (8 questions)
          </Button>
        </div>
      </div>
    </div>
  )
}