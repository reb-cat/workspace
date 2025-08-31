import { BookOpen, Target, Sparkles, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface StudentProgress {
  currentTopic: string
  completedLessons: number
  totalLessons: number
  streakDays: number
  confidenceLevel: number
}

interface WelcomeScreenProps {
  onStartLearning: () => void
  progress: StudentProgress | null
}

export function WelcomeScreen({ onStartLearning, progress }: WelcomeScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] max-w-2xl mx-auto text-center space-y-8">
      {/* Welcome Header */}
      <div className="space-y-4">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg">
          <Sparkles className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Welcome to Your Math Tutor
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-md mx-auto">
          I'm here to help you bridge the gap between Algebra 1 and Geometry through personalized, conversational learning.
        </p>
      </div>

      {/* Progress Card */}
      {progress && (
        <Card className="w-full bg-white/70 backdrop-blur-sm border-white/30 shadow-xl dark:bg-gray-800/70 dark:border-gray-700/30">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-800 dark:text-gray-200">Your Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">Current Topic</span>
              <Badge variant="secondary" className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                {progress.currentTopic}
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">Lessons Completed</span>
              <span className="font-semibold text-gray-800 dark:text-gray-200">
                {progress.completedLessons} / {progress.totalLessons}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">Learning Streak</span>
              <span className="font-semibold text-orange-600 dark:text-orange-400">
                {progress.streakDays} days 🔥
              </span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
        <Card className="bg-white/60 backdrop-blur-sm border-white/30 hover:bg-white/80 transition-all duration-200 dark:bg-gray-800/60 dark:border-gray-700/30 dark:hover:bg-gray-800/80">
          <CardContent className="p-6 text-center space-y-3">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-gray-800 dark:text-gray-200">Personalized Learning</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Adaptive lessons that match your pace and learning style
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white/60 backdrop-blur-sm border-white/30 hover:bg-white/80 transition-all duration-200 dark:bg-gray-800/60 dark:border-gray-700/30 dark:hover:bg-gray-800/80">
          <CardContent className="p-6 text-center space-y-3">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-400 to-violet-500 rounded-xl">
              <Target className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-gray-800 dark:text-gray-200">Real-World Examples</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Connect math to architecture, design, and nature
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white/60 backdrop-blur-sm border-white/30 hover:bg-white/80 transition-all duration-200 dark:bg-gray-800/60 dark:border-gray-700/30 dark:hover:bg-gray-800/80">
          <CardContent className="p-6 text-center space-y-3">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-gray-800 dark:text-gray-200">Patient Support</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Get help whenever you need it, at your own pace
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Start Button */}
      <Button
        onClick={onStartLearning}
        size="lg"
        className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-xl px-8 py-3 shadow-lg hover:shadow-xl transition-all duration-200 group"
      >
        Start Learning
        <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
      </Button>
    </div>
  )
}