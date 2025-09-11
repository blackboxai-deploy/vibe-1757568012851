"use client"

export interface QuizQuestion {
  id: string
  type: 'multiple-choice' | 'true-false' | 'identification'
  question: string
  options?: string[]
  correctAnswer: string | number
  explanation: string
  difficulty: 'easy' | 'medium' | 'hard'
  category: 'anatomy' | 'function' | 'classification' | 'ecology' | 'general'
  imageUrl?: string
  plantReference?: string
}

export interface Quiz {
  id: string
  title: string
  description: string
  questions: QuizQuestion[]
  timeLimit?: number // in minutes
  category: string
  difficulty: 'easy' | 'medium' | 'hard'
}

// Mock quiz database for prototype
const biologyQuizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    type: 'multiple-choice',
    question: 'What is the primary function of a plant\'s roots?',
    options: [
      'Photosynthesis',
      'Water and nutrient absorption',
      'Reproduction',
      'Gas exchange'
    ],
    correctAnswer: 1,
    explanation: 'Roots are primarily responsible for anchoring the plant and absorbing water and nutrients from the soil.',
    difficulty: 'easy',
    category: 'anatomy',
    imageUrl: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/76eb125f-7c9d-469d-94ea-e5a07ebeb196.png'
  },
  {
    id: 'q2',
    type: 'multiple-choice',
    question: 'Which part of the plant is responsible for photosynthesis?',
    options: [
      'Roots',
      'Stem',
      'Leaves',
      'Flowers'
    ],
    correctAnswer: 2,
    explanation: 'Leaves contain chlorophyll and are the primary site of photosynthesis, where sunlight is converted into energy.',
    difficulty: 'easy',
    category: 'function',
    imageUrl: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/5c580704-42ab-4dff-b2fd-2262c6df301d.png'
  },
  {
    id: 'q3',
    type: 'true-false',
    question: 'All plants produce flowers.',
    correctAnswer: 0,
    explanation: 'Not all plants produce flowers. Some plants like ferns, mosses, and conifers reproduce without flowers.',
    difficulty: 'medium',
    category: 'classification'
  },
  {
    id: 'q4',
    type: 'multiple-choice',
    question: 'What is the process by which plants lose water through their leaves?',
    options: [
      'Photosynthesis',
      'Respiration',
      'Transpiration',
      'Germination'
    ],
    correctAnswer: 2,
    explanation: 'Transpiration is the process by which water is absorbed by roots, moves through the plant, and is released as water vapor through leaf pores (stomata).',
    difficulty: 'medium',
    category: 'function',
    imageUrl: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/386a4936-c4b5-4cb4-9d43-e27394f87e8a.png'
  },
  {
    id: 'q5',
    type: 'multiple-choice',
    question: 'Which plant structure protects the stem and provides support?',
    options: [
      'Epidermis',
      'Bark',
      'Cambium',
      'Phloem'
    ],
    correctAnswer: 1,
    explanation: 'Bark is the outer protective layer of woody stems and trunks, providing protection from insects, diseases, and environmental damage.',
    difficulty: 'medium',
    category: 'anatomy',
    imageUrl: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/d90b5847-b700-4346-b147-44633a52307f.png'
  },
  {
    id: 'q6',
    type: 'identification',
    question: 'Identify the plant family that roses belong to.',
    correctAnswer: 'Rosaceae',
    explanation: 'Roses belong to the Rosaceae family, which also includes apples, cherries, strawberries, and many other economically important plants.',
    difficulty: 'hard',
    category: 'classification'
  },
  {
    id: 'q7',
    type: 'true-false',
    question: 'Chlorophyll gives plants their green color.',
    correctAnswer: 1,
    explanation: 'Chlorophyll is the green pigment in plants that absorbs light energy for photosynthesis, giving most plants their characteristic green color.',
    difficulty: 'easy',
    category: 'function'
  },
  {
    id: 'q8',
    type: 'multiple-choice',
    question: 'What is the reproductive part of a flowering plant?',
    options: [
      'Leaf',
      'Root',
      'Stem',
      'Flower'
    ],
    correctAnswer: 3,
    explanation: 'Flowers contain the reproductive organs of plants (stamens and pistils) and are responsible for producing seeds.',
    difficulty: 'easy',
    category: 'anatomy',
    imageUrl: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/75a7fee0-6387-44da-a4e5-8456c300667f.png'
  },
  {
    id: 'q9',
    type: 'multiple-choice',
    question: 'Which tissue transports water from roots to leaves?',
    options: [
      'Phloem',
      'Xylem',
      'Cambium',
      'Cortex'
    ],
    correctAnswer: 1,
    explanation: 'Xylem tissue transports water and dissolved minerals from the roots up to the rest of the plant.',
    difficulty: 'hard',
    category: 'anatomy'
  },
  {
    id: 'q10',
    type: 'true-false',
    question: 'Plants can survive without sunlight for extended periods.',
    correctAnswer: 0,
    explanation: 'Most plants require sunlight for photosynthesis to produce energy. While some plants can survive short periods in darkness using stored energy, extended periods without sunlight are fatal.',
    difficulty: 'medium',
    category: 'ecology'
  }
]

export class QuizGenerator {
  private static questions: QuizQuestion[] = biologyQuizQuestions

  static generateQuiz(
    category: 'random' | 'anatomy' | 'function' | 'classification' | 'ecology' = 'random',
    difficulty: 'mixed' | 'easy' | 'medium' | 'hard' = 'mixed',
    questionCount: number = 5
  ): Quiz {
    let availableQuestions = [...this.questions]

    // Filter by category
    if (category !== 'random') {
      availableQuestions = availableQuestions.filter(q => q.category === category)
    }

    // Filter by difficulty
    if (difficulty !== 'mixed') {
      availableQuestions = availableQuestions.filter(q => q.difficulty === difficulty)
    }

    // Shuffle and select questions
    const shuffledQuestions = availableQuestions.sort(() => Math.random() - 0.5)
    const selectedQuestions = shuffledQuestions.slice(0, Math.min(questionCount, shuffledQuestions.length))

    // Fill remaining slots with random questions if needed
    if (selectedQuestions.length < questionCount) {
      const remaining = this.questions
        .filter(q => !selectedQuestions.find(sq => sq.id === q.id))
        .sort(() => Math.random() - 0.5)
        .slice(0, questionCount - selectedQuestions.length)
      
      selectedQuestions.push(...remaining)
    }

    const quiz: Quiz = {
      id: `quiz-${Date.now()}`,
      title: this.getQuizTitle(category, difficulty),
      description: this.getQuizDescription(category, difficulty),
      questions: selectedQuestions,
      timeLimit: Math.max(selectedQuestions.length * 1.5, 5), // 1.5 minutes per question, minimum 5 minutes
      category: category,
      difficulty: difficulty === 'mixed' ? this.getDominantDifficulty(selectedQuestions) : (difficulty as 'easy' | 'medium' | 'hard')
    }

    return quiz
  }

  static generatePlantSpecificQuiz(plantName: string, plantData: any): Quiz {
    // Generate questions based on specific plant data
    const plantQuestions: QuizQuestion[] = [
      {
        id: `plant-q1-${Date.now()}`,
        type: 'multiple-choice',
        question: `What is the scientific name of ${plantName}?`,
        options: [
          plantData.scientificName,
          'Rosa canina',
          'Helianthus maximus',
          'Plantus genericius'
        ].sort(() => Math.random() - 0.5),
        correctAnswer: plantData.scientificName,
        explanation: `${plantName} has the scientific name ${plantData.scientificName}.`,
        difficulty: 'medium',
        category: 'classification',
        plantReference: plantName
      },
      {
        id: `plant-q2-${Date.now()}`,
        type: 'multiple-choice',
        question: `Which family does ${plantName} belong to?`,
        options: [
          plantData.family,
          'Asteraceae',
          'Rosaceae',
          'Fabaceae'
        ].sort(() => Math.random() - 0.5),
        correctAnswer: plantData.family,
        explanation: `${plantName} belongs to the ${plantData.family} family.`,
        difficulty: 'hard',
        category: 'classification',
        plantReference: plantName
      }
    ]

    // Add general biology questions
    const additionalQuestions = this.questions
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)

    return {
      id: `plant-quiz-${Date.now()}`,
      title: `Quiz: ${plantName}`,
      description: `Test your knowledge about ${plantName} and plant biology`,
      questions: [...plantQuestions, ...additionalQuestions],
      timeLimit: 8,
      category: 'plant-specific',
      difficulty: 'medium' as const
    }
  }

  private static getQuizTitle(category: string, difficulty: string): string {
    const categoryNames = {
      random: 'Plant Biology',
      anatomy: 'Plant Anatomy',
      function: 'Plant Functions',
      classification: 'Plant Classification',
      ecology: 'Plant Ecology'
    }

    const difficultyNames = {
      mixed: 'Mixed Level',
      easy: 'Beginner',
      medium: 'Intermediate', 
      hard: 'Advanced'
    }

    return `${categoryNames[category as keyof typeof categoryNames] || 'Plant Biology'} - ${difficultyNames[difficulty as keyof typeof difficultyNames] || 'Mixed Level'}`
  }

  private static getQuizDescription(_category: string, _difficulty: string): string {
    return `Test your knowledge of plant biology with questions covering various aspects of plant life and structure.`
  }

  private static getDominantDifficulty(questions: QuizQuestion[]): 'easy' | 'medium' | 'hard' {
    const difficultyCounts = questions.reduce((acc, q) => {
      acc[q.difficulty] = (acc[q.difficulty] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return Object.keys(difficultyCounts).reduce((a, b) => 
      difficultyCounts[a] > difficultyCounts[b] ? a : b
    ) as 'easy' | 'medium' | 'hard'
  }

  static getAvailableCategories(): Array<{value: string, label: string}> {
    return [
      { value: 'random', label: '🎲 Mixed Topics' },
      { value: 'anatomy', label: '🔬 Plant Anatomy' },
      { value: 'function', label: '⚙️ Plant Functions' },
      { value: 'classification', label: '📝 Plant Classification' },
      { value: 'ecology', label: '🌍 Plant Ecology' }
    ]
  }

  static getAvailableDifficulties(): Array<{value: string, label: string}> {
    return [
      { value: 'mixed', label: '🎯 Mixed Difficulty' },
      { value: 'easy', label: '🌱 Beginner' },
      { value: 'medium', label: '🌿 Intermediate' },
      { value: 'hard', label: '🌳 Advanced' }
    ]
  }
}