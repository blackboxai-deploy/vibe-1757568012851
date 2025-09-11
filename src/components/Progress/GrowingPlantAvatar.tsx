"use client"

import { useEffect, useState } from 'react'

interface GrowingPlantAvatarProps {
  stage: 'seed' | 'sprout' | 'seedling' | 'young-plant' | 'mature-plant' | 'flowering-tree'
  level: number
  progressPercentage: number
  animated?: boolean
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

export function GrowingPlantAvatar({ 
  stage, 
  level, 
  progressPercentage, 
  animated = true, 
  size = 'md' 
}: GrowingPlantAvatarProps) {
  const [showGrowthAnimation, setShowGrowthAnimation] = useState(false)
  const [waterDroplets, setWaterDroplets] = useState<Array<{id: number, x: number}>>([])

  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32',
    xl: 'w-48 h-48'
  }

  useEffect(() => {
    if (animated) {
      setShowGrowthAnimation(true)
      const timer = setTimeout(() => setShowGrowthAnimation(false), 1000)
      return () => clearTimeout(timer)
    }
    return undefined
  }, [stage, animated])

  const triggerWateringAnimation = () => {
    const drops = Array.from({ length: 5 }, (_, i) => ({
      id: Date.now() + i,
      x: 20 + Math.random() * 60
    }))
    setWaterDroplets(drops)
    setTimeout(() => setWaterDroplets([]), 2000)
  }

  const getPlantEmoji = () => {
    switch (stage) {
      case 'seed': return '🌰'
      case 'sprout': return '🌱'
      case 'seedling': return '🌿'
      case 'young-plant': return '🪴'
      case 'mature-plant': return '🌳'
      case 'flowering-tree': return '🌸'
      default: return '🌱'
    }
  }

  const getStageColor = () => {
    switch (stage) {
      case 'seed': return 'from-yellow-600 to-orange-600'
      case 'sprout': return 'from-green-400 to-green-600'
      case 'seedling': return 'from-green-500 to-green-700'
      case 'young-plant': return 'from-green-600 to-emerald-700'
      case 'mature-plant': return 'from-emerald-600 to-green-800'
      case 'flowering-tree': return 'from-pink-500 to-purple-600'
      default: return 'from-green-400 to-green-600'
    }
  }

  const getStageDescription = () => {
    switch (stage) {
      case 'seed': return 'Just getting started!'
      case 'sprout': return 'First signs of growth!'
      case 'seedling': return 'Growing stronger!'
      case 'young-plant': return 'Developing nicely!'
      case 'mature-plant': return 'Thriving and healthy!'
      case 'flowering-tree': return 'In full bloom!'
      default: return 'Growing!'
    }
  }

  return (
    <div className="relative flex flex-col items-center space-y-2">
      {/* Water droplet animation */}
      {waterDroplets.map(drop => (
        <div
          key={drop.id}
          className="absolute top-0 w-2 h-2 bg-blue-400 rounded-full animate-bounce opacity-70"
          style={{
            left: `${drop.x}%`,
            animationDuration: '1s',
            animationDelay: `${Math.random() * 0.5}s`
          }}
        >
          💧
        </div>
      ))}

      {/* Plant avatar container */}
      <div 
        className={`
          relative ${sizeClasses[size]} 
          bg-gradient-to-br ${getStageColor()} 
          rounded-full flex items-center justify-center 
          shadow-lg border-4 border-white
          ${showGrowthAnimation ? 'animate-pulse scale-110' : ''}
          transition-all duration-500
        `}
        onClick={triggerWateringAnimation}
        role="button"
        tabIndex={0}
        title={`Click to water your plant! Current stage: ${stage}`}
      >
        {/* Plant emoji */}
        <span className={`
          ${size === 'xl' ? 'text-6xl' : size === 'lg' ? 'text-4xl' : size === 'md' ? 'text-3xl' : 'text-2xl'}
          ${showGrowthAnimation ? 'animate-bounce' : ''}
        `}>
          {getPlantEmoji()}
        </span>

        {/* Level indicator */}
        <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-md">
          {level}
        </div>

        {/* Progress ring */}
        <svg 
          className="absolute inset-0 w-full h-full -rotate-90" 
          viewBox="0 0 100 100"
        >
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="3"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="rgba(255,255,255,0.8)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={`${progressPercentage * 2.83} 283`}
            className="transition-all duration-500"
          />
        </svg>
      </div>

      {/* Stage info */}
      <div className="text-center">
        <div className="text-sm font-medium text-gray-700 capitalize">
          {stage.replace('-', ' ')}
        </div>
        <div className="text-xs text-gray-500">
          {getStageDescription()}
        </div>
        <div className="text-xs text-gray-400">
          Level {level} • {Math.round(progressPercentage)}%
        </div>
      </div>

      {/* Growth particles */}
      {showGrowthAnimation && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-green-400 rounded-full animate-ping"
              style={{
                top: `${20 + Math.random() * 60}%`,
                left: `${20 + Math.random() * 60}%`,
                animationDelay: `${i * 0.1}s`,
                animationDuration: '1s'
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}