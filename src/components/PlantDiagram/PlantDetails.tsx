"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { InteractiveDiagram } from './InteractiveDiagram'

interface PlantDetailsProps {
  plant: {
    commonName: string
    scientificName: string
    family: string
    description: string
    habitat: string
    uses: string[]
    parts: Array<{
      name: string
      description: string
      x: number
      y: number
      color: string
    }>
    imageUrl: string
    funFacts: string[]
    careInstructions?: string[]
  }
  confidence: number
  onNewScan?: () => void
}

export function PlantDetails({ plant, confidence, onNewScan }: PlantDetailsProps) {
  const [selectedPart, setSelectedPart] = useState<string | null>(null)

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.9) return 'bg-green-500'
    if (confidence >= 0.7) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  const getConfidenceText = (confidence: number) => {
    if (confidence >= 0.9) return 'High Confidence'
    if (confidence >= 0.7) return 'Medium Confidence'
    return 'Low Confidence'
  }

  return (
    <div className="space-y-6">
      {/* Header with plant identification */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <h2 className="text-2xl font-bold text-green-800">{plant.commonName}</h2>
                <Badge 
                  className={`${getConfidenceColor(confidence)} text-white`}
                >
                  {Math.round(confidence * 100)}% {getConfidenceText(confidence)}
                </Badge>
              </div>
              <p className="text-lg italic text-green-700">{plant.scientificName}</p>
              <p className="text-sm text-green-600">Family: {plant.family}</p>
            </div>
          </div>
          <CardDescription className="text-green-700 leading-relaxed">
            {plant.description}
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Main content tabs */}
      <Tabs defaultValue="anatomy" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="anatomy">🔬 Anatomy</TabsTrigger>
          <TabsTrigger value="info">📋 Info</TabsTrigger>
          <TabsTrigger value="facts">💡 Facts</TabsTrigger>
          <TabsTrigger value="care">🌱 Care</TabsTrigger>
        </TabsList>

        {/* Interactive Anatomy Tab */}
        <TabsContent value="anatomy" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <span>🔬</span>
                <span>Interactive Plant Anatomy</span>
              </CardTitle>
              <CardDescription>
                Click on different parts of the plant to learn about their functions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <InteractiveDiagram
                plant={plant}
                selectedPart={selectedPart}
                onPartSelect={setSelectedPart}
              />
              
              {/* Selected part details */}
              {selectedPart && (
                <Card className="mt-6 bg-blue-50 border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-blue-800 flex items-center space-x-2">
                      <div 
                        className="w-4 h-4 rounded-full border-2 border-blue-600"
                        style={{ 
                          backgroundColor: plant.parts.find(p => p.name === selectedPart)?.color 
                        }}
                      ></div>
                      <span>{selectedPart}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-blue-700">
                      {plant.parts.find(p => p.name === selectedPart)?.description}
                    </p>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Plant Information Tab */}
        <TabsContent value="info" className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-green-700">🏞️ Habitat</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">{plant.habitat}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-blue-700">🛠️ Uses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {plant.uses.map((use, index) => (
                    <Badge key={index} variant="outline" className="text-blue-600 border-blue-200">
                      {use}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Fun Facts Tab */}
        <TabsContent value="facts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-purple-700">🤓 Fun Facts</CardTitle>
              <CardDescription>Interesting facts about {plant.commonName}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {plant.funFacts.map((fact, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex-shrink-0 w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <p className="text-purple-800">{fact}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Care Instructions Tab */}
        <TabsContent value="care" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-green-700">🌱 Care Instructions</CardTitle>
              <CardDescription>
                {plant.careInstructions ? 
                  'How to care for your plant' : 
                  'General plant care principles'
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {(plant.careInstructions || [
                  'Provide adequate sunlight for the species',
                  'Water when soil feels dry to touch',
                  'Ensure good drainage to prevent root rot',
                  'Monitor for pests and diseases regularly'
                ]).map((instruction, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex-shrink-0 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm">
                      ✓
                    </div>
                    <p className="text-green-800">{instruction}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button 
          onClick={onNewScan}
          className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700"
        >
          📸 Scan Another Plant
        </Button>
        <Button variant="outline">
          🧠 Take Quiz About This Plant
        </Button>
        <Button variant="outline">
          📊 View My Progress
        </Button>
      </div>
    </div>
  )
}