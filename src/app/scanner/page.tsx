"use client"

import { useState } from 'react'
import { ScannerInterface } from '@/components/Camera/ScannerInterface'
import { PlantDetails } from '@/components/PlantDiagram/PlantDetails'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface ScanResult {
  plant: any
  confidence: number
  timestamp: Date
}

export default function ScannerPage() {
  const [scanResult, setScanResult] = useState<ScanResult | null>(null)
  const [showScanner, setShowScanner] = useState(true)

  const handleScanComplete = (result: ScanResult) => {
    setScanResult(result)
    setShowScanner(false)
  }

  const handleNewScan = () => {
    setScanResult(null)
    setShowScanner(true)
  }

  if (!showScanner && scanResult) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Plant Analysis</h1>
            <p className="text-gray-600">Detailed information about your scanned plant</p>
          </div>
          <Button onClick={handleNewScan} variant="outline">
            📸 Scan Another
          </Button>
        </div>
        
        <PlantDetails 
          plant={scanResult.plant} 
          confidence={scanResult.confidence}
          onNewScan={handleNewScan}
        />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
          AI Plant Scanner
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Use your camera to identify plants and learn about their biology with interactive diagrams
        </p>
      </div>

      {/* Feature highlights */}
      <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
        <Card className="text-center p-4">
          <CardHeader className="pb-2">
            <div className="text-2xl mb-2">🔍</div>
            <CardTitle className="text-lg">Real-time ID</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-sm">
              Instant plant identification using advanced AI recognition
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="text-center p-4">
          <CardHeader className="pb-2">
            <div className="text-2xl mb-2">📊</div>
            <CardTitle className="text-lg">Interactive Diagrams</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-sm">
              Explore plant parts with clickable, educational annotations
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="text-center p-4">
          <CardHeader className="pb-2">
            <div className="text-2xl mb-2">📚</div>
            <CardTitle className="text-lg">Learn Biology</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-sm">
              Discover functions, facts, and care instructions
            </CardDescription>
          </CardContent>
        </Card>
      </div>

      <ScannerInterface onScanComplete={handleScanComplete} />

      {/* Tips section */}
      <Card className="max-w-2xl mx-auto bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardHeader>
          <CardTitle className="text-lg text-green-800 flex items-center space-x-2">
            <span>💡</span>
            <span>Scanning Tips</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-green-700">
            <li className="flex items-start space-x-2">
              <span className="text-green-500 font-bold">•</span>
              <span>Ensure good lighting - natural light works best</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-green-500 font-bold">•</span>
              <span>Keep the plant centered in the camera frame</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-green-500 font-bold">•</span>
              <span>Include distinctive features like flowers, leaves, or bark</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-green-500 font-bold">•</span>
              <span>Hold the camera steady for clearer image capture</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}