"use client"

import { useState, useEffect } from 'react'

interface ScanningOverlayProps {
  isActive: boolean
  showInstructions?: boolean
}

export function ScanningOverlay({ isActive, showInstructions = true }: ScanningOverlayProps) {
  const [scanLinePosition, setScanLinePosition] = useState(0)

  useEffect(() => {
    if (!isActive) return

    const interval = setInterval(() => {
      setScanLinePosition(prev => (prev >= 100 ? 0 : prev + 2))
    }, 50)

    return () => clearInterval(interval)
  }, [isActive])

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Scanning Frame */}
      <div className="absolute inset-4 border-2 border-white/30 rounded-lg">
        {/* Corner brackets */}
        <div className="absolute top-0 left-0 w-6 h-6 border-l-2 border-t-2 border-green-400"></div>
        <div className="absolute top-0 right-0 w-6 h-6 border-r-2 border-t-2 border-green-400"></div>
        <div className="absolute bottom-0 left-0 w-6 h-6 border-l-2 border-b-2 border-green-400"></div>
        <div className="absolute bottom-0 right-0 w-6 h-6 border-r-2 border-b-2 border-green-400"></div>
        
        {/* Center crosshair */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-8 h-8 border-2 border-green-400 rounded-full bg-green-400/10">
            <div className="absolute inset-2 border border-green-400 rounded-full"></div>
          </div>
        </div>
        
        {/* Scanning line animation */}
        {isActive && (
          <div 
            className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-green-400 to-transparent transition-all duration-75"
            style={{ top: `${scanLinePosition}%` }}
          >
            <div className="absolute inset-0 bg-green-400 blur-sm"></div>
          </div>
        )}
      </div>

      {/* Instructions overlay */}
      {showInstructions && !isActive && (
        <div className="absolute bottom-8 left-4 right-4">
          <div className="bg-black/70 text-white px-4 py-2 rounded-lg text-sm text-center backdrop-blur-sm">
            📱 Position plant within the frame and tap scan
          </div>
        </div>
      )}
      
      {/* Scanning status overlay */}
      {isActive && (
        <div className="absolute bottom-8 left-4 right-4">
          <div className="bg-green-500/90 text-white px-4 py-3 rounded-lg text-center backdrop-blur-sm">
            <div className="flex items-center justify-center space-x-2">
              <div className="animate-pulse w-2 h-2 bg-white rounded-full"></div>
              <span className="font-medium">🔍 Scanning plant...</span>
            </div>
          </div>
        </div>
      )}
      
      {/* Grid overlay for better composition */}
      <div className="absolute inset-4 pointer-events-none">
        <div className="w-full h-full grid grid-cols-3 grid-rows-3 opacity-20">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="border border-white/30"></div>
          ))}
        </div>
      </div>
    </div>
  )
}