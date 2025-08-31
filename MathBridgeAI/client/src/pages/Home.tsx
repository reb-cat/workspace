import { useState, useRef, useEffect } from 'react'
import { Send, BookOpen, Brain, Target } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { ChatMessage } from '@/components/ChatMessage'
import { MathRenderer } from '@/components/MathRenderer'
import { ProgressHeader } from '@/components/ProgressHeader'
import { WelcomeScreen } from '@/components/WelcomeScreen'
import { AssessmentScreen } from '@/components/AssessmentScreen'
import { getChatResponse, getStudentProgress, getAssessmentQuestions, getExtendedAssessmentQuestions, submitAssessment } from '@/api/tutor'
import { useToast } from '@/hooks/useToast'

interface Message {
  id: string
  content: string
  sender: 'student' | 'tutor'
  timestamp: Date
  mathContent?: string
}

interface StudentProgress {
  currentTopic: string
  completedLessons: number
  totalLessons: number
  streakDays: number
  confidenceLevel: number
}

interface Question {
  id: string
  question: string
  type: string
  options?: string[]
}

export function Home() {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showWelcome, setShowWelcome] = useState(true)
  const [showAssessment, setShowAssessment] = useState(false)
  const [progress, setProgress] = useState<StudentProgress | null>(null)
  const [showProgress, setShowProgress] = useState(false)
  const [assessmentQuestions, setAssessmentQuestions] = useState<Question[]>([])
  const [isAssessmentLoading, setIsAssessmentLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { toast } = useToast()

  useEffect(() => {
    loadProgress()
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const loadProgress = async () => {
    try {
      console.log('Loading student progress...')
      const response = await getStudentProgress()
      setProgress(response.data)
    } catch (error) {
      console.error('Failed to load progress:', error)
      toast({
        title: "Error",
        description: "Failed to load your progress",
        variant: "destructive",
      })
    }
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleStartLearning = async () => {
    console.log('Starting learning session...')
    try {
      setIsLoading(true)
      const response = await getAssessmentQuestions()
      setAssessmentQuestions(response.data.questions)
      setShowWelcome(false)
      setShowAssessment(true)
    } catch (error) {
      console.error('Failed to load assessment:', error)
      toast({
        title: "Error",
        description: "Failed to load assessment questions",
        variant: "destructive",
      })
      // Fallback to direct chat
      setShowWelcome(false)
      setShowAssessment(false)
      startDirectChat()
    } finally {
      setIsLoading(false)
    }
  }

  const startDirectChat = () => {
    const welcomeMessage: Message = {
      id: Date.now().toString(),
      content: "Hello! I'm your math tutor. I'm here to help you bridge the gap between Algebra 1 and Geometry. What would you like to explore today? We could look at how algebraic equations describe geometric shapes, or dive into real-world applications in architecture and design.",
      sender: 'tutor',
      timestamp: new Date()
    }
    setMessages([welcomeMessage])
  }

  const handleAssessmentComplete = async (answers: Array<{questionId: string, answer: string}>) => {
    try {
      setIsAssessmentLoading(true)
      const response = await submitAssessment(answers)

      setShowAssessment(false)

      // Create a direct, action-oriented welcome message
      const directMessage: Message = {
        id: Date.now().toString(),
        content: `Perfect! Now we know where to begin - let's dive into quadratic equations and see how they create beautiful parabolic shapes in architecture.

Imagine you're designing a bridge arch. The curve you see follows the equation y = -x² + 4x. Let's explore what this means and how changing the numbers affects the shape.

What do you think happens to the arch if we change the 4 to a 6?`,
        sender: 'tutor',
        timestamp: new Date(),
        mathContent: "y = -x² + 4x"
      }

      setMessages([directMessage])

      toast({
        title: "Let's start learning!",
        description: "Ready to explore the connection between algebra and geometry.",
      })
    } catch (error) {
      console.error('Failed to submit assessment:', error)
      toast({
        title: "Error",
        description: "Failed to process assessment. Let's start with a general introduction.",
        variant: "destructive",
      })
      // Fallback to direct chat
      setShowAssessment(false)
      startDirectChat()
    } finally {
      setIsAssessmentLoading(false)
    }
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return

    console.log('Sending message:', inputValue)
    const studentMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: 'student',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, studentMessage])
    setInputValue('')
    setIsLoading(true)

    try {
      const response = await getChatResponse(inputValue, messages)
      const tutorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: response.content,
        sender: 'tutor',
        timestamp: new Date(),
        mathContent: response.mathContent
      }
      setMessages(prev => [...prev, tutorMessage])
    } catch (error) {
      console.error('Failed to get tutor response:', error)
      toast({
        title: "Error",
        description: "Failed to get response from tutor",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  if (showWelcome) {
    return <WelcomeScreen onStartLearning={handleStartLearning} progress={progress} />
  }

  if (showAssessment) {
    return (
      <AssessmentScreen
        questions={assessmentQuestions}
        onComplete={handleAssessmentComplete}
        isLoading={isAssessmentLoading}
      />
    )
  }

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto">
      {/* Progress Header */}
      <ProgressHeader
        progress={progress}
        isVisible={showProgress}
        onToggle={() => setShowProgress(!showProgress)}
      />

      {/* Chat Container */}
      <div className="flex-1 flex flex-col bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden dark:bg-gray-800/70 dark:border-gray-700/20">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200/50 max-w-xs dark:from-blue-900/20 dark:to-indigo-900/20 dark:border-blue-700/50">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                    <span className="text-sm text-blue-600 dark:text-blue-400">Thinking...</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-gray-200/50 bg-white/50 backdrop-blur-sm p-4 dark:border-gray-700/50 dark:bg-gray-800/50">
          <div className="flex space-x-3">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask a question or describe what you're thinking..."
              className="flex-1 bg-white/80 border-gray-200/50 focus:border-blue-400 focus:ring-blue-400/20 rounded-xl dark:bg-gray-700/80 dark:border-gray-600/50 dark:focus:border-blue-500 dark:text-gray-200"
              disabled={isLoading}
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isLoading}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-xl px-6 shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-4 flex flex-wrap gap-2 justify-center">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setInputValue("I see rectangles everywhere - my phone, door, window...")}
          className="bg-white/60 backdrop-blur-sm border-white/30 hover:bg-white/80 rounded-full dark:bg-gray-800/60 dark:border-gray-700/30 dark:hover:bg-gray-800/80 dark:text-gray-200"
        >
          <BookOpen className="w-3 h-3 mr-1" />
          Shapes Around Me
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setInputValue("I notice patterns in the tiles on the floor")}
          className="bg-white/60 backdrop-blur-sm border-white/30 hover:bg-white/80 rounded-full dark:bg-gray-800/60 dark:border-gray-700/30 dark:hover:bg-gray-800/80 dark:text-gray-200"
        >
          <Target className="w-3 h-3 mr-1" />
          I Notice...
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setInputValue("This is confusing, can we try something simpler?")}
          className="bg-white/60 backdrop-blur-sm border-white/30 hover:bg-white/80 rounded-full dark:bg-gray-800/60 dark:border-gray-700/30 dark:hover:bg-gray-800/80 dark:text-gray-200"
        >
          <Brain className="w-3 h-3 mr-1" />
          Need Help
        </Button>
      </div>
    </div>
  )
}