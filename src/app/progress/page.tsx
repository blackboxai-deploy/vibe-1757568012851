"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { useProgress } from '@/hooks/use-progress'
import { GrowingPlantAvatar } from '@/components/Progress/GrowingPlantAvatar'

export default function ProgressPage() {
  const {
    progress,
    isLoading,
    getProgressPercentage,
    getXPForNextLevel,
    getPlantGrowthStage,
    getUnlockedAchievements
  } = useProgress()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center space-y-4">
          <div className="animate-spin w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full mx-auto"></div>
          <p className="text-gray-600">Loading your progress...</p>
        </div>
      </div>
    )
  }

  const progressPercentage = getProgressPercentage()
  const xpToNextLevel = getXPForNextLevel(progress.totalXP)
  const plantStage = getPlantGrowthStage()
  const unlockedAchievements = getUnlockedAchievements()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
          Your Learning Journey
        </h1>
        <p className="text-gray-600">Track your progress and watch your knowledge grow</p>
      </div>

      {/* Main progress overview */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Growing Plant Avatar */}
        <Card className="lg:col-span-1">
          <CardHeader className="text-center">
            <CardTitle className="text-green-700">Your Plant Avatar</CardTitle>
            <CardDescription>Growing with your learning progress</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center space-y-4">
            <GrowingPlantAvatar 
              stage={plantStage}
              level={progress.level}
              progressPercentage={progressPercentage}
              size="xl"
              animated={true}
            />
            
            <div className="text-center space-y-2">
              <div className="flex items-center justify-center space-x-2">
                <span className="text-sm text-gray-600">Progress to Level {progress.level + 1}:</span>
              </div>
              <Progress value={progressPercentage} className="w-48" />
              <p className="text-xs text-gray-500">
                {xpToNextLevel} XP needed for next level
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Stats Overview */}
        <div className="lg:col-span-2 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-green-700">Total XP</CardTitle>
                <span className="text-2xl">⭐</span>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-800">{progress.totalXP}</div>
                <p className="text-xs text-gray-600">Experience Points</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-blue-700">Level</CardTitle>
                <span className="text-2xl">🏆</span>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-800">{progress.level}</div>
                <p className="text-xs text-gray-600">Current Level</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-purple-700">Plants Scanned</CardTitle>
                <span className="text-2xl">📸</span>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-800">{progress.plantsScanned}</div>
                <p className="text-xs text-gray-600">
                  {progress.plantCollection.length} unique plants
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-orange-700">Quiz Score</CardTitle>
                <span className="text-2xl">🧠</span>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-800">
                  {progress.quizzesTaken > 0 
                    ? Math.round((progress.correctAnswers / (progress.quizzesTaken * 5)) * 100)
                    : 0
                  }%
                </div>
                <p className="text-xs text-gray-600">
                  {progress.correctAnswers} correct out of {progress.quizzesTaken * 5}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span>🏅</span>
            <span>Achievements</span>
            <Badge variant="outline">{unlockedAchievements.length}/{progress.achievements.length}</Badge>
          </CardTitle>
          <CardDescription>Unlock achievements by completing various activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {progress.achievements.map((achievement) => {
              const isUnlocked = achievement.progress >= achievement.maxProgress
              const progressPercent = (achievement.progress / achievement.maxProgress) * 100

              return (
                <div
                  key={achievement.id}
                  className={`
                    p-4 rounded-lg border transition-all duration-200
                    ${isUnlocked 
                      ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200 shadow-md' 
                      : 'bg-gray-50 border-gray-200'
                    }
                  `}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`text-2xl ${isUnlocked ? '' : 'grayscale opacity-50'}`}>
                      {achievement.icon}
                    </div>
                    <div className="flex-1 space-y-2">
                      <div>
                        <h3 className={`font-semibold text-sm ${
                          isUnlocked ? 'text-yellow-800' : 'text-gray-600'
                        }`}>
                          {achievement.title}
                        </h3>
                        <p className={`text-xs ${
                          isUnlocked ? 'text-yellow-700' : 'text-gray-500'
                        }`}>
                          {achievement.description}
                        </p>
                      </div>
                      
                      {!isUnlocked && (
                        <div className="space-y-1">
                          <Progress value={progressPercent} className="h-2" />
                          <p className="text-xs text-gray-500">
                            {achievement.progress}/{achievement.maxProgress}
                          </p>
                        </div>
                      )}
                      
                      {isUnlocked && achievement.unlockedAt && (
                        <Badge variant="outline" className="text-xs">
                          Unlocked {achievement.unlockedAt.toLocaleDateString()}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Learning Stats */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <span>📊</span>
              <span>Learning Statistics</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Plants in Collection:</span>
              <Badge variant="outline">{progress.plantCollection.filter(p => !p.startsWith('anatomy-')).length}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Anatomy Explored:</span>
              <Badge variant="outline">{progress.plantCollection.filter(p => p.startsWith('anatomy-')).length}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Quiz Accuracy:</span>
              <Badge variant="outline">
                {progress.quizzesTaken > 0 
                  ? `${Math.round((progress.correctAnswers / (progress.quizzesTaken * 5)) * 100)}%`
                  : 'N/A'
                }
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Learning Streak:</span>
              <Badge variant="outline">{progress.streakDays} days</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <span>🎯</span>
              <span>Next Goals</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="text-sm space-y-2">
              {progress.achievements
                .filter(a => a.progress < a.maxProgress)
                .sort((a, b) => (b.progress / b.maxProgress) - (a.progress / a.maxProgress))
                .slice(0, 3)
                .map(achievement => (
                  <div key={achievement.id} className="flex items-center space-x-2">
                    <span>{achievement.icon}</span>
                    <span className="flex-1 text-gray-700">{achievement.title}</span>
                    <Badge variant="outline" className="text-xs">
                      {achievement.progress}/{achievement.maxProgress}
                    </Badge>
                  </div>
                ))
              }
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700">
          📸 Scan New Plant
        </Button>
        <Button variant="outline">
          🧠 Take Quiz
        </Button>
        <Button variant="outline">
          📚 View Plant Collection
        </Button>
      </div>
    </div>
  )
}