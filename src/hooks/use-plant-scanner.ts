"use client"

import { useState, useCallback } from 'react'

interface PlantPart {
  name: string
  description: string
  x: number
  y: number
  color: string
}

interface PlantInfo {
  id: string
  commonName: string
  scientificName: string
  family: string
  description: string
  habitat: string
  uses: string[]
  parts: PlantPart[]
  imageUrl: string
  funFacts: string[]
  careInstructions?: string[]
}

interface ScanResult {
  plant: PlantInfo
  confidence: number
  timestamp: Date
}

// Mock plant database for prototype
const mockPlantDatabase: PlantInfo[] = [
  {
    id: 'rose-1',
    commonName: 'Garden Rose',
    scientificName: 'Rosa rubiginosa',
    family: 'Rosaceae',
    description: 'A classic flowering plant with fragrant blooms and thorny stems. Roses are popular in gardens worldwide for their beauty and symbolism.',
    habitat: 'Temperate gardens, well-drained soil with partial to full sunlight',
    uses: ['Ornamental', 'Perfume making', 'Medicinal (rose hip)', 'Culinary (rose water)'],
    parts: [
      { name: 'Flower', description: 'The colorful, fragrant reproductive structure', x: 50, y: 20, color: '#ff6b9d' },
      { name: 'Leaves', description: 'Compound leaves with serrated edges for photosynthesis', x: 70, y: 40, color: '#4ecdc4' },
      { name: 'Stem', description: 'Woody stem with thorns for protection', x: 50, y: 60, color: '#45b7d1' },
      { name: 'Thorns', description: 'Sharp protective structures to deter herbivores', x: 40, y: 50, color: '#f9ca24' },
      { name: 'Roots', description: 'Underground root system for nutrient absorption', x: 50, y: 85, color: '#6c5ce7' }
    ],
    imageUrl: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/00380425-e64b-4e33-badd-054225e363d6.png',
    funFacts: [
      'Roses have been cultivated for over 5,000 years',
      'There are over 300 species of roses worldwide',
      'Rose hips are rich in Vitamin C',
      'The oldest living rose is over 1,000 years old'
    ],
    careInstructions: [
      'Water deeply but infrequently',
      'Provide 6+ hours of sunlight daily',
      'Prune dead blooms regularly',
      'Apply mulch around the base'
    ]
  },
  {
    id: 'sunflower-1',
    commonName: 'Common Sunflower',
    scientificName: 'Helianthus annuus',
    family: 'Asteraceae',
    description: 'A tall annual plant with large yellow flower heads that track the sun throughout the day (heliotropism).',
    habitat: 'Open fields, full sun exposure, well-drained soil',
    uses: ['Oil production', 'Bird feed', 'Human food (seeds)', 'Ornamental'],
    parts: [
      { name: 'Flower Head', description: 'Large composite flower made of many small florets', x: 50, y: 15, color: '#f39c12' },
      { name: 'Petals', description: 'Bright yellow ray petals surrounding the center', x: 45, y: 25, color: '#f1c40f' },
      { name: 'Seeds', description: 'Nutritious seeds arranged in spiral patterns', x: 50, y: 20, color: '#8b4513' },
      { name: 'Leaves', description: 'Large heart-shaped leaves for maximum photosynthesis', x: 30, y: 45, color: '#27ae60' },
      { name: 'Stem', description: 'Thick, sturdy stem that can grow very tall', x: 50, y: 65, color: '#2ecc71' },
      { name: 'Roots', description: 'Deep taproot system for water and nutrient uptake', x: 50, y: 90, color: '#8e44ad' }
    ],
    imageUrl: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/4cc9644b-67cf-4f25-805b-d6ff62f4d353.png',
    funFacts: [
      'Sunflowers can grow up to 30 feet tall',
      'A single sunflower head contains up to 2,000 seeds',
      'Sunflowers are native to North America',
      'They can help clean contaminated soil (phytoremediation)'
    ]
  },
  {
    id: 'maple-1',
    commonName: 'Sugar Maple',
    scientificName: 'Acer saccharum',
    family: 'Sapindaceae',
    description: 'A deciduous tree known for its brilliant fall colors and maple syrup production. Important timber and landscape tree.',
    habitat: 'Deciduous forests, well-drained soil, cool climates',
    uses: ['Maple syrup production', 'Timber', 'Ornamental', 'Firewood'],
    parts: [
      { name: 'Leaves', description: 'Distinctive 5-lobed palmate leaves', x: 60, y: 30, color: '#e74c3c' },
      { name: 'Branches', description: 'Strong branches forming the tree canopy', x: 40, y: 40, color: '#34495e' },
      { name: 'Trunk', description: 'Main woody stem containing valuable sap', x: 50, y: 70, color: '#7f8c8d' },
      { name: 'Bark', description: 'Protective outer layer with distinctive patterns', x: 45, y: 65, color: '#95a5a6' },
      { name: 'Root System', description: 'Extensive root network for stability and nutrition', x: 50, y: 95, color: '#9b59b6' }
    ],
    imageUrl: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/b798198b-2d27-40b1-ab5d-35650df9daa8.png',
    funFacts: [
      'It takes 40 gallons of sap to make 1 gallon of maple syrup',
      'Sugar maples can live over 400 years',
      'The maple leaf is a symbol of Canada',
      'Maple wood is prized for musical instruments'
    ]
  }
]

export function usePlantScanner() {
  const [isScanning, setIsScanning] = useState(false)
  const [scanResult, setScanResult] = useState<ScanResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const scanImage = useCallback(async (imageData: string): Promise<ScanResult | null> => {
    setIsScanning(true)
    setError(null)

    try {
      // Simulate API processing time
      await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 2000))

      // Mock AI plant identification - in real implementation, this would call a plant identification API
      const randomPlant = mockPlantDatabase[Math.floor(Math.random() * mockPlantDatabase.length)]
      const confidence = 0.75 + Math.random() * 0.2 // Simulate 75-95% confidence

      const result: ScanResult = {
        plant: {
          ...randomPlant,
          imageUrl: imageData // Use the captured image
        },
        confidence: parseFloat(confidence.toFixed(2)),
        timestamp: new Date()
      }

      setScanResult(result)
      return result
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to identify plant'
      setError(errorMessage)
      return null
    } finally {
      setIsScanning(false)
    }
  }, [])

  const clearResult = useCallback(() => {
    setScanResult(null)
    setError(null)
  }, [])

  const generateRandomPlant = useCallback((): PlantInfo => {
    return mockPlantDatabase[Math.floor(Math.random() * mockPlantDatabase.length)]
  }, [])

  return {
    isScanning,
    scanResult,
    error,
    scanImage,
    clearResult,
    generateRandomPlant,
    mockPlants: mockPlantDatabase
  }
}