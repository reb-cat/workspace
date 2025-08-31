import { Card, CardContent } from '@/components/ui/card'
import { MathRenderer } from './MathRenderer'
import { cn } from '@/lib/utils'

interface Message {
  id: string
  content: string
  sender: 'student' | 'tutor'
  timestamp: Date
  mathContent?: string
}

interface ChatMessageProps {
  message: Message
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isStudent = message.sender === 'student'

  return (
    <div className={cn("flex", isStudent ? "justify-end" : "justify-start")}>
      <Card className={cn(
        "max-w-[80%] shadow-sm border-0",
        isStudent
          ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white"
          : "bg-gradient-to-r from-gray-50 to-white border-gray-200/50 dark:from-gray-800 dark:to-gray-700 dark:border-gray-600/50"
      )}>
        <CardContent className="p-4">
          <div className="space-y-3">
            <p className={cn(
              "text-sm leading-relaxed",
              isStudent ? "text-white" : "text-gray-800 dark:text-gray-200"
            )}>
              {message.content}
            </p>

            {message.mathContent && (
              <div className="mt-3 p-3 bg-white/90 dark:bg-gray-900/90 rounded-lg border border-gray-200/50 dark:border-gray-600/50">
                <MathRenderer content={message.mathContent} />
              </div>
            )}
          </div>

          <div className={cn(
            "text-xs mt-2 opacity-70",
            isStudent ? "text-blue-100" : "text-gray-500 dark:text-gray-400"
          )}>
            {message.timestamp.toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit'
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}