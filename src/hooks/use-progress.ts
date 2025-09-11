"use client"

import { useState, useCallback, useEffect } from 'react'

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  unlockedAt?: Date
  progress: number
  maxProgress: number
  category: 'scanning' | 'learning' | 'quiz' | 'exploration'
}

export interface UserProgress {
  level: number
  totalXP: number
  plantsScanned: number
  quizzesTaken: number
  correctAnswers: number
  achievements: Achievement[]
  plantCollection: string[]
  streakDays: number
  lastActiveDate: Date
}

const initialAchievements: Achievement[] = [
  {
    id: 'first-scan',
    title: 'First Discovery',
    description: 'Scan your first plant',
    icon: '📸',
    progress: 0,
    maxProgress: 1,
    category: 'scanning'
  },
  {
    id: 'plant-collector',
    title: 'Plant Collector',
    description: 'Scan 5 different plants',
    icon: '🌿',
    progress: 0,
    maxProgress: 5,
    category: 'scanning'
  },
  {
    id: 'quiz-novice',
    title: 'Quiz Novice',
    description: 'Complete your first quiz',
    icon: '🧠',
    progress: 0,
    maxProgress: 1,
    category: 'quiz'
  },
  {
    id: 'knowledge-seeker',
    title: 'Knowledge Seeker',
    description: 'Answer 25 questions correctly',
    icon: '📚',
    progress: 0,
    maxProgress: 25,
    category: 'quiz'
  },
  {
    id: 'anatomy-expert',
    title: 'Anatomy Expert',
    description: 'Explore plant parts on 10 different plants',
    icon: '🔬',
    progress: 0,
    maxProgress: 10,
    category: 'learning'
  },
  {
    id: 'streak-starter',
    title: 'Streak Starter',
    description: 'Use the app for 3 consecutive days',
    icon: '🔥',
    progress: 0,
    maxProgress: 3,
    category: 'exploration'
  }
]

const defaultProgress: UserProgress = {
  level: 1,
  totalXP: 0,
  plantsScanned: 0,
  quizzesTaken: 0,
  correctAnswers: 0,
  achievements: initialAchievements,
  plantCollection: [],
  streakDays: 0,
  lastActiveDate: new Date()
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(defaultProgress)
  const [isLoading, setIsLoading] = useState(true)

  // Load progress from localStorage on mount
  useEffect(() => {
    const savedProgress = localStorage.getItem('ecolearn-progress')
    if (savedProgress) {
      try {
        const parsed = JSON.parse(savedProgress)
        // Ensure achievements array has all current achievements
        const updatedAchievements = initialAchievements.map(initial => {
          const saved = parsed.achievements?.find((a: Achievement) => a.id === initial.id)
          return saved || initial
        })
        setProgress({
          ...defaultProgress,
          ...parsed,
          achievements: updatedAchievements,
          lastActiveDate: new Date(parsed.lastActiveDate || Date.now())
        })
      } catch (error) {
        console.error('Failed to load progress:', error)
      }
    }
    setIsLoading(false)
  }, [])

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('ecolearn-progress', JSON.stringify(progress))
    }
  }, [progress, isLoading])

  const calculateLevel = useCallback((xp: number): number => {
    return Math.floor(xp / 100) + 1
  }, [])

  const getXPForNextLevel = useCallback((currentXP: number): number => {
    const currentLevel = calculateLevel(currentXP)
    return currentLevel * 100 - currentXP
  }, [calculateLevel])

  const addXP = useCallback((amount: number, source: string) => {
    setProgress(prev => {
      const newXP = prev.totalXP + amount
      const newLevel = calculateLevel(newXP)
      const leveledUp = newLevel > prev.level

      console.log(`+${amount} XP from ${source}${leveledUp ? ` - Level up to ${newLevel}!` : ''}`)

      return {
        ...prev,
        totalXP: newXP,
        level: newLevel
      }
    })
  }, [calculateLevel])

  const addPlantScan = useCallback((plantId: string) => {
    setProgress(prev => {
      const alreadyScanned = prev.plantCollection.includes(plantId)
      const newCollection = alreadyScanned ? prev.plantCollection : [...prev.plantCollection, plantId]
      const newCount = prev.plantsScanned + 1

      // Update achievements
      const updatedAchievements = prev.achievements.map(achievement => {
        if (achievement.category === 'scanning') {
          if (achievement.id === 'first-scan' && newCount >= 1) {
            return { ...achievement, progress: Math.min(1, achievement.progress + 1), unlockedAt: achievement.unlockedAt || new Date() }
          }
          if (achievement.id === 'plant-collector') {
            return { ...achievement, progress: Math.min(5, newCollection.length) }
          }
        }
        return achievement
      })

      // Award XP
      const xpGain = alreadyScanned ? 10 : 25 // Less XP for duplicate scans
      
      return {
        ...prev,
        plantsScanned: newCount,
        plantCollection: newCollection,
        achievements: updatedAchievements,
        totalXP: prev.totalXP + xpGain,
        level: calculateLevel(prev.totalXP + xpGain)
      }
    })
  }, [calculateLevel])

  const addQuizResult = useCallback((correct: number, total: number) => {
    setProgress(prev => {
      const newQuizCount = prev.quizzesTaken + 1
      const newCorrectCount = prev.correctAnswers + correct

      // Update achievements
      const updatedAchievements = prev.achievements.map(achievement => {
        if (achievement.category === 'quiz') {
          if (achievement.id === 'quiz-novice' && newQuizCount >= 1) {
            return { ...achievement, progress: Math.min(1, achievement.progress + 1), unlockedAt: achievement.unlockedAt || new Date() }
          }
          if (achievement.id === 'knowledge-seeker') {
            return { ...achievement, progress: Math.min(25, newCorrectCount) }
          }
        }
        return achievement
      })

      // Award XP based on performance
      const accuracy = correct / total
      const baseXP = correct * 10
      const bonusXP = accuracy >= 0.8 ? 20 : accuracy >= 0.6 ? 10 : 0
      const totalXP = baseXP + bonusXP

      return {
        ...prev,
        quizzesTaken: newQuizCount,
        correctAnswers: newCorrectCount,
        achievements: updatedAchievements,
        totalXP: prev.totalXP + totalXP,
        level: calculateLevel(prev.totalXP + totalXP)
      }
    })
  }, [calculateLevel])

  const addAnatomyExploration = useCallback((plantId: string) => {
    setProgress(prev => {
      const exploredKey = `anatomy-${plantId}`
      const alreadyExplored = prev.plantCollection.includes(exploredKey)
      
      if (alreadyExplored) return prev

      const newCollection = [...prev.plantCollection, exploredKey]

      // Update anatomy expert achievement
      const updatedAchievements = prev.achievements.map(achievement => {
        if (achievement.id === 'anatomy-expert') {
          const anatomyCount = newCollection.filter(item => item.startsWith('anatomy-')).length
          return { ...achievement, progress: Math.min(10, anatomyCount) }
        }
        return achievement
      })

      return {
        ...prev,
        plantCollection: newCollection,
        achievements: updatedAchievements,
        totalXP: prev.totalXP + 15,
        level: calculateLevel(prev.totalXP + 15)
      }
    })
  }, [calculateLevel])

  const getUnlockedAchievements = useCallback(() => {
    return progress.achievements.filter(achievement => 
      achievement.progress >= achievement.maxProgress && achievement.unlockedAt
    )
  }, [progress.achievements])

  const getProgressPercentage = useCallback(() => {
    const currentLevelXP = (progress.level - 1) * 100
    const progressInLevel = progress.totalXP - currentLevelXP
    return (progressInLevel / 100) * 100
  }, [progress.totalXP, progress.level])

  const getPlantGrowthStage = useCallback(() => {
    const percentage = getProgressPercentage()
    const level = progress.level
    
    if (level === 1) {
      if (percentage < 30) return 'seed'
      if (percentage < 70) return 'sprout'
      return 'seedling'
    } else if (level <= 3) {
      return 'young-plant'
    } else if (level <= 6) {
      return 'mature-plant'
    } else {
      return 'flowering-tree'
    }
  }, [getProgressPercentage, progress.level])

  const resetProgress = useCallback(() => {
    setProgress(defaultProgress)
    localStorage.removeItem('ecolearn-progress')
  }, [])

  return {
    progress,
    isLoading,
    addXP,
    addPlantScan,
    addQuizResult,
    addAnatomyExploration,
    getUnlockedAchievements,
    getProgressPercentage,
    getXPForNextLevel,
    getPlantGrowthStage,
    resetProgress,
    calculateLevel
  }
}