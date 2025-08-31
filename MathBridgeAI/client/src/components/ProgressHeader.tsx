import { ChevronDown, ChevronUp, Trophy, Target, Flame } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface StudentProgress {
  currentTopic: string
  completedLessons: number
  totalLessons: number
  streakDays: number
  confidenceLevel: number
}

interface ProgressHeaderProps {
  progress: StudentProgress | null
  isVisible: boolean
  onToggle: () => void
}

export function ProgressHeader({ progress, isVisible, onToggle }: ProgressHeaderProps) {
  if (!progress) return null

  const progressPercentage = (progress.completedLessons / progress.totalLessons) * 100

  return (
    <div className="mb-4">
      <Button
        variant="ghost"
        onClick={onToggle}
        className="w-full justify-between bg-white/60 backdrop-blur-sm border border-white/30 rounded-xl hover:bg-white/80 transition-all duration-200 dark:bg-gray-800/60 dark:border-gray-700/30 dark:hover:bg-gray-800/80"
      >
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {isVisible ? 'Hide Progress' : 'Show Progress'}
        </span>
        {isVisible ? (
          <ChevronUp className="w-4 h-4 text-gray-500 dark:text-gray-400" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-500 dark:text-gray-400" />
        )}
      </Button>

      <div className={cn(
        "overflow-hidden transition-all duration-300 ease-in-out",
        isVisible ? "max-h-40 opacity-100 mt-3" : "max-h-0 opacity-0"
      )}>
        <Card className="bg-white/70 backdrop-blur-sm border-white/30 shadow-lg dark:bg-gray-800/70 dark:border-gray-700/30">
          <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Current Topic */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Target className="w-4 h-4 text-blue-500" />
                  <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Current Topic</span>
                </div>
                <Badge variant="secondary" className="bg-blue-100 text-blue-700 text-xs dark:bg-blue-900/30 dark:text-blue-300">
                  {progress.currentTopic}
                </Badge>
              </div>

              {/* Lessons Progress */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Trophy className="w-4 h-4 text-green-500" />
                  <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Lessons</span>
                </div>
                <div className="space-y-1">
                  <Progress value={progressPercentage} className="h-2" />
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {progress.completedLessons} / {progress.totalLessons}
                  </span>
                </div>
              </div>

              {/* Streak */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Flame className="w-4 h-4 text-orange-500" />
                  <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Streak</span>
                </div>
                <span className="text-sm font-semibold text-orange-600 dark:text-orange-400">
                  {progress.streakDays} days
                </span>
              </div>

              {/* Confidence Level */}
              <div className="space-y-2">
                <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Confidence</span>
                <div className="space-y-1">
                  <Progress value={progress.confidenceLevel} className="h-2" />
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {progress.confidenceLevel}%
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}