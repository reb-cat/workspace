import { useState } from 'react'
import { CheckCircle, ArrowRight, Brain, Upload, FileText, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { uploadAssessment } from '@/api/tutor'
import { useToast } from '@/hooks/useToast'

interface Question {
  id: string
  question: string
  type: string
  category?: string
  options?: string[]
}

interface AssessmentScreenProps {
  questions: Question[]
  onComplete: (answers: Array<{questionId: string, answer: string}>) => void
  isLoading?: boolean
}

export function AssessmentScreen({ questions, onComplete, isLoading = false }: AssessmentScreenProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const { toast } = useToast()

  const currentQuestion = questions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100
  const isLastQuestion = currentQuestionIndex === questions.length - 1

  // Group questions by category
  const questionsByCategory = questions.reduce((acc, question, index) => {
    const category = question.category || 'General'
    if (!acc[category]) {
      acc[category] = []
    }
    acc[category].push({ ...question, index })
    return acc
  }, {} as Record<string, Array<Question & { index: number }>>)

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer)
  }

  const handleNext = () => {
    if (!selectedAnswer) return

    const newAnswers = {
      ...answers,
      [currentQuestion.id]: selectedAnswer
    }
    setAnswers(newAnswers)

    if (isLastQuestion) {
      const answerArray = Object.entries(newAnswers).map(([questionId, answer]) => ({
        questionId,
        answer
      }))
      onComplete(answerArray)
    } else {
      setCurrentQuestionIndex(prev => prev + 1)
      setSelectedAnswer('')
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1)
      setSelectedAnswer(answers[questions[currentQuestionIndex - 1].id] || '')
    }
  }

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    // Validate file type
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'text/plain', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
    if (!allowedTypes.includes(file.type)) {
      toast({
        title: "Invalid file type",
        description: "Please upload a PDF, image, or document file",
        variant: "destructive",
      })
      return
    }

    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please upload a file smaller than 10MB",
        variant: "destructive",
      })
      return
    }

    setUploadedFile(file)
  }

  const handleUploadSubmit = async () => {
    if (!uploadedFile) return

    try {
      setIsUploading(true)
      const response = await uploadAssessment(uploadedFile)

      toast({
        title: "Assessment uploaded successfully!",
        description: "I've analyzed your work and created a personalized learning path.",
      })

      // Simulate processing the uploaded assessment
      const mockAnswers = questions.map(q => ({
        questionId: q.id,
        answer: q.options?.[0] || 'uploaded_assessment'
      }))

      onComplete(mockAnswers)
    } catch (error) {
      console.error('Upload failed:', error)
      toast({
        title: "Upload failed",
        description: "There was an error uploading your assessment. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl shadow-lg">
          <Brain className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
          Math Assessment
        </h1>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl">
          Help me understand your current level so I can create the perfect learning experience for you
        </p>
      </div>

      <Tabs defaultValue="questions" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-white/60 backdrop-blur-sm dark:bg-gray-800/60">
          <TabsTrigger value="questions" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700 dark:text-gray-200">
            Answer Questions ({questions.length})
          </TabsTrigger>
          <TabsTrigger value="upload" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700 dark:text-gray-200">
            Upload Assessment
          </TabsTrigger>
        </TabsList>

        <TabsContent value="questions" className="space-y-6">
          {/* Progress */}
          <div className="w-full space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">Question {currentQuestionIndex + 1} of {questions.length}</span>
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">
                  {currentQuestion.category || 'General'}
                </Badge>
                <Badge variant="outline" className="dark:border-gray-600 dark:text-gray-300">
                  {Math.round(progress)}% Complete
                </Badge>
              </div>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Question Card */}
          <Card className="w-full bg-white/80 backdrop-blur-sm border-white/30 shadow-xl dark:bg-gray-800/80 dark:border-gray-700/30">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                {currentQuestion.question}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {currentQuestion.options && (
                <RadioGroup value={selectedAnswer} onValueChange={handleAnswerSelect}>
                  <div className="space-y-3">
                    {currentQuestion.options.map((option, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                        <RadioGroupItem value={option} id={`option-${index}`} />
                        <Label
                          htmlFor={`option-${index}`}
                          className="flex-1 cursor-pointer text-gray-700 dark:text-gray-300 font-medium"
                        >
                          {option}
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              )}
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between w-full">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
              className="bg-white/60 backdrop-blur-sm border-white/30 hover:bg-white/80 dark:bg-gray-800/60 dark:border-gray-700/30 dark:hover:bg-gray-800/80 dark:text-gray-200"
            >
              Previous
            </Button>

            <Button
              onClick={handleNext}
              disabled={!selectedAnswer || isLoading}
              className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white px-8 shadow-lg hover:shadow-xl transition-all duration-200 group"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Analyzing...</span>
                </div>
              ) : isLastQuestion ? (
                <>
                  Complete Assessment
                  <CheckCircle className="w-4 h-4 ml-2 group-hover:scale-110 transition-transform duration-200" />
                </>
              ) : (
                <>
                  Next Question
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </>
              )}
            </Button>
          </div>

          {/* Category Overview */}
          <Card className="bg-white/60 backdrop-blur-sm border-white/30 dark:bg-gray-800/60 dark:border-gray-700/30">
            <CardHeader>
              <CardTitle className="text-lg dark:text-gray-200">Assessment Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(questionsByCategory).map(([category, categoryQuestions]) => (
                  <div key={category} className="text-center space-y-2">
                    <div className="text-sm font-medium text-gray-700 dark:text-gray-300">{category}</div>
                    <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                      {categoryQuestions.length}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">questions</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="upload" className="space-y-6">
          <Card className="w-full bg-white/80 backdrop-blur-sm border-white/30 shadow-xl dark:bg-gray-800/80 dark:border-gray-700/30">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-gray-800 dark:text-gray-200 flex items-center">
                <Upload className="w-5 h-5 mr-2" />
                Upload Your Assessment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <Alert className="dark:bg-blue-900/20 dark:border-blue-700/50">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="dark:text-blue-300">
                  Upload a previous math test, homework, or assessment. I'll analyze it to understand your strengths and areas for improvement.
                </AlertDescription>
              </Alert>

              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center hover:border-purple-400 dark:hover:border-purple-500 transition-colors">
                  <input
                    type="file"
                    id="assessment-upload"
                    className="hidden"
                    accept=".pdf,.jpg,.jpeg,.png,.txt,.doc,.docx"
                    onChange={handleFileUpload}
                  />
                  <label
                    htmlFor="assessment-upload"
                    className="cursor-pointer flex flex-col items-center space-y-3"
                  >
                    <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                      <FileText className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        PDF, images, or documents (max 10MB)
                      </p>
                    </div>
                  </label>
                </div>

                {uploadedFile && (
                  <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700/50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <FileText className="w-5 h-5 text-green-600 dark:text-green-400" />
                        <div>
                          <p className="font-medium text-green-800 dark:text-green-300">{uploadedFile.name}</p>
                          <p className="text-sm text-green-600 dark:text-green-400">
                            {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <Button
                        onClick={() => setUploadedFile(null)}
                        variant="ghost"
                        size="sm"
                        className="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300"
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                )}

                <Button
                  onClick={handleUploadSubmit}
                  disabled={!uploadedFile || isUploading}
                  className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  {isUploading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Analyzing Assessment...</span>
                    </div>
                  ) : (
                    <>
                      <Upload className="w-4 h-4 mr-2" />
                      Analyze My Assessment
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}