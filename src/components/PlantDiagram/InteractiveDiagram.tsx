"use client"

import { useState, useEffect } from 'react'

interface PlantPart {
  name: string
  description: string
  x: number
  y: number
  color: string
}

interface InteractiveDiagramProps {
  plant: {
    imageUrl: string
    parts: PlantPart[]
    commonName: string
  }
  selectedPart: string | null
  onPartSelect: (partName: string | null) => void
}

export function InteractiveDiagram({ plant, selectedPart, onPartSelect }: InteractiveDiagramProps) {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [hoveredPart, setHoveredPart] = useState<string | null>(null)

  useEffect(() => {
    setImageLoaded(false)
  }, [plant.imageUrl])

  const handlePartClick = (partName: string) => {
    if (selectedPart === partName) {
      onPartSelect(null)
    } else {
      onPartSelect(partName)
    }
  }

  const getPartOpacity = (partName: string) => {
    if (!selectedPart && !hoveredPart) return 0.8
    if (selectedPart === partName || hoveredPart === partName) return 1
    if (selectedPart && selectedPart !== partName) return 0.4
    return 0.8
  }

  const getPartScale = (partName: string) => {
    if (selectedPart === partName || hoveredPart === partName) return 'scale-110'
    return 'scale-100'
  }

  return (
    <div className="relative max-w-2xl mx-auto">
      {/* Main plant image */}
      <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
            <div className="text-center space-y-2">
              <div className="animate-spin w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full mx-auto"></div>
              <p className="text-gray-600">Loading plant image...</p>
            </div>
          </div>
        )}
        
        <img
          src={plant.imageUrl}
          alt={plant.commonName}
          className="w-full h-full object-cover"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageLoaded(true)}
        />

        {/* Interactive overlay with plant parts */}
        {imageLoaded && (
          <div className="absolute inset-0">
            <svg 
              className="w-full h-full" 
              viewBox="0 0 100 100" 
              preserveAspectRatio="none"
            >
              {/* Connection lines from parts to labels */}
              {plant.parts.map((part, index) => (
                <g key={`${part.name}-${index}`}>
                  {/* Animated pulsing circle for each part */}
                  <circle
                    cx={part.x}
                    cy={part.y}
                    r="2"
                    fill={part.color}
                    className={`cursor-pointer transition-all duration-300 ${getPartScale(part.name)}`}
                    style={{ opacity: getPartOpacity(part.name) }}
                    onClick={() => handlePartClick(part.name)}
                    onMouseEnter={() => setHoveredPart(part.name)}
                    onMouseLeave={() => setHoveredPart(null)}
                  >
                    <animate
                      attributeName="r"
                      values="1.5;3;1.5"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  </circle>
                  
                  {/* Outer ring for selected/hovered parts */}
                  {(selectedPart === part.name || hoveredPart === part.name) && (
                    <circle
                      cx={part.x}
                      cy={part.y}
                      r="4"
                      fill="none"
                      stroke={part.color}
                      strokeWidth="0.5"
                      className="animate-pulse"
                    />
                  )}
                </g>
              ))}
            </svg>

            {/* Floating labels for parts */}
            {plant.parts.map((part, index) => {
              const isActive = selectedPart === part.name || hoveredPart === part.name
              return (
                <div
                  key={`label-${part.name}-${index}`}
                  className={`absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-all duration-300 ${
                    isActive ? 'scale-110 z-10' : 'scale-100'
                  }`}
                  style={{ 
                    left: `${part.x}%`, 
                    top: `${part.y}%`,
                    opacity: getPartOpacity(part.name)
                  }}
                >
                  <div 
                    className={`px-2 py-1 rounded text-xs font-medium text-white shadow-lg transition-all duration-300 ${
                      isActive ? 'shadow-xl' : 'shadow-lg'
                    }`}
                    style={{ backgroundColor: part.color }}
                  >
                    {part.name}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Parts legend */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
        {plant.parts.map((part, index) => (
          <button
            key={`legend-${part.name}-${index}`}
            className={`flex items-center space-x-2 p-2 rounded-lg border transition-all duration-200 ${
              selectedPart === part.name
                ? 'bg-blue-50 border-blue-300 shadow-md scale-105'
                : 'bg-white border-gray-200 hover:bg-gray-50 hover:scale-105'
            }`}
            onClick={() => handlePartClick(part.name)}
            onMouseEnter={() => setHoveredPart(part.name)}
            onMouseLeave={() => setHoveredPart(null)}
          >
            <div 
              className="w-3 h-3 rounded-full border-2 border-white shadow-sm"
              style={{ backgroundColor: part.color }}
            ></div>
            <span className={`text-sm font-medium ${
              selectedPart === part.name ? 'text-blue-800' : 'text-gray-700'
            }`}>
              {part.name}
            </span>
          </button>
        ))}
      </div>

      {/* Instructions */}
      <div className="mt-4 text-center">
        <p className="text-sm text-gray-600">
          {selectedPart 
            ? `Click on "${selectedPart}" again to deselect, or choose another part to learn about`
            : 'Click on any part of the plant above or in the legend to learn more about it'
          }
        </p>
      </div>
    </div>
  )
}