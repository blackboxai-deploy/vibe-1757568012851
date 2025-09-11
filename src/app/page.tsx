"use client"

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default function HomePage() {
  return (
    <div className="space-y-12 py-8">
      {/* Hero Section */}
      <section className="text-center space-y-6">
        <div className="space-y-4">
          <Badge className="px-4 py-2 text-sm bg-gradient-to-r from-green-500 to-blue-600">
            🚀 Prototype v1.0 - Hackathon Ready
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
            Learn Nature with AI
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Scan plants with your camera, discover their secrets through interactive diagrams, 
            and grow your knowledge with our gamified learning system.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/scanner">
            <Button size="lg" className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 px-8 py-3 text-lg">
              📱 Start Scanning
            </Button>
          </Link>
          <Link href="/quiz">
            <Button variant="outline" size="lg" className="px-8 py-3 text-lg">
              🧠 Take Quiz
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid md:grid-cols-3 gap-6">
        <Card className="border-green-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
          <CardHeader>
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">📸</span>
            </div>
            <CardTitle className="text-green-700">AI Plant Scanner</CardTitle>
            <CardDescription>
              Point your camera at any plant and get instant identification with detailed biological information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Real-time plant recognition</li>
              <li>• Interactive part labeling</li>
              <li>• Educational diagrams</li>
              <li>• Detailed plant information</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="border-blue-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
          <CardHeader>
            <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🌱</span>
            </div>
            <CardTitle className="text-blue-700">Gamified Progress</CardTitle>
            <CardDescription>
              Watch your virtual plant grow as you learn and complete challenges
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Growing plant avatar</li>
              <li>• Achievement badges</li>
              <li>• Progress tracking</li>
              <li>• Level-based rewards</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="border-purple-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
          <CardHeader>
            <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🧠</span>
            </div>
            <CardTitle className="text-purple-700">Smart Quizzes</CardTitle>
            <CardDescription>
              Test your knowledge with AI-generated questions based on what you've learned
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Adaptive difficulty</li>
              <li>• Plant-specific questions</li>
              <li>• Visual learning aids</li>
              <li>• Instant feedback</li>
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* How It Works */}
      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-center text-gray-800">How It Works</h2>
        <div className="grid md:grid-cols-4 gap-4">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl text-white">1</span>
            </div>
            <h3 className="font-semibold text-lg">Scan</h3>
            <p className="text-gray-600 text-sm">Point your camera at any plant or biological specimen</p>
          </div>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl text-white">2</span>
            </div>
            <h3 className="font-semibold text-lg">Learn</h3>
            <p className="text-gray-600 text-sm">Discover parts, functions, and interesting facts with interactive diagrams</p>
          </div>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl text-white">3</span>
            </div>
            <h3 className="font-semibold text-lg">Quiz</h3>
            <p className="text-gray-600 text-sm">Test your knowledge with AI-generated questions</p>
          </div>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl text-white">4</span>
            </div>
            <h3 className="font-semibold text-lg">Grow</h3>
            <p className="text-gray-600 text-sm">Watch your progress with growing plant avatars and achievements</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center space-y-6 py-12 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl border border-green-100">
        <h2 className="text-3xl font-bold text-gray-800">Ready to Start Learning?</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Join thousands of students discovering the wonders of nature through interactive, 
          gamified learning experiences powered by cutting-edge AI technology.
        </p>
        <Link href="/scanner">
          <Button size="lg" className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 px-12 py-4 text-lg">
            Begin Your Journey 🌿
          </Button>
        </Link>
      </section>
    </div>
  )
}