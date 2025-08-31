import api from './api'

// Description: Get student progress data
// Endpoint: GET /api/tutor/progress
// Request: {}
// Response: { currentTopic: string, completedLessons: number, totalLessons: number, streakDays: number, confidenceLevel: number }
export const getStudentProgress = async () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        data: {
          currentTopic: 'Quadratic Equations & Parabolas',
          completedLessons: 8,
          totalLessons: 20,
          streakDays: 5,
          confidenceLevel: 72
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   const response = await api.get('/api/tutor/progress')
  //   return response.data
  // } catch (error: any) {
  //   throw new Error(error?.response?.data?.message || error.message)
  // }
}

// Description: Send a chat message and get AI tutor response
// Endpoint: POST /api/tutor/chat
// Request: { message: string, conversationHistory: Array<{content: string, sender: string}>, studentData?: any }
// Response: { content: string, mathContent?: string, suggestions?: Array<string> }
export const getChatResponse = async (message: string, conversationHistory: any[], studentData?: any) => {
  // Mocking the response with executive function support principles
  return new Promise((resolve) => {
    setTimeout(() => {
      const concreteResponses = [
        {
          content: "Think about your bedroom - what shape is it?"
        },
        {
          content: "Picture cutting a pizza into equal slices. What do you notice about each piece?"
        },
        {
          content: "Have you ever noticed how doorways are always rectangles? What makes that shape work?"
        },
        {
          content: "Look at your phone screen. What shape do you see?"
        },
        {
          content: "Think about a basketball court from above. What do you notice about its shape?"
        },
        {
          content: "Picture a bridge you've seen. What shape is the arch underneath?"
        },
        {
          content: "What do you notice about the way stairs are built? Each step is the same... what?"
        },
        {
          content: "Think about a slice of cake. If you cut it in half, what happens to the size?"
        }
      ];
      
      const discoveryResponses = [
        {
          content: "What do you notice about that shape?"
        },
        {
          content: "How could you check that?"
        },
        {
          content: "What's the same about all rectangles you can think of?"
        },
        {
          content: "If you made it twice as wide, what do you think would happen?"
        },
        {
          content: "What pattern do you see there?"
        }
      ];

      const supportiveResponses = [
        {
          content: "Let's try something simpler. Picture a square tile on the floor."
        },
        {
          content: "This might be a good time for a short break. When you're ready, think about a window."
        },
        {
          content: "No worries! Let's start with something you can see right now."
        }
      ];

      // Choose response type based on message content and conversation length
      let responses;
      if (message.toLowerCase().includes('confused') || message.toLowerCase().includes('don\'t understand')) {
        responses = supportiveResponses;
      } else if (conversationHistory.length > 4) {
        responses = discoveryResponses;
      } else {
        responses = concreteResponses;
      }

      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      resolve(randomResponse);
    }, 1000);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   const response = await api.post('/api/tutor/chat', {
  //     message,
  //     conversationHistory: conversationHistory.map(msg => ({
  //       content: msg.content,
  //       sender: msg.sender
  //     })),
  //     studentData
  //   })
  //   return response.data.data
  // } catch (error: any) {
  //   throw new Error(error?.response?.data?.message || error.message)
  // }
}

// Description: Save student's work and notes
// Endpoint: POST /api/tutor/save-work
// Request: { content: string, type: 'note' | 'solution' | 'reflection' }
// Response: { success: boolean, message: string }
export const saveStudentWork = async (content: string, type: 'note' | 'solution' | 'reflection') => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Work saved successfully'
      });
    }, 300);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   const response = await api.post('/api/tutor/save-work', { content, type })
  //   return response.data
  // } catch (error: any) {
  //   throw new Error(error?.response?.data?.message || error.message)
  // }
}

// Description: Get personalized learning suggestions
// Endpoint: GET /api/tutor/suggestions
// Request: {}
// Response: { suggestions: Array<{title: string, description: string, difficulty: string}> }
export const getLearningsuggestions = async () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        data: {
          suggestions: [
            {
              title: 'Explore Parabolas in Architecture',
              description: 'Discover how parabolic shapes are used in building design',
              difficulty: 'intermediate'
            },
            {
              title: 'Real-World Applications',
              description: 'See how math concepts apply to everyday situations',
              difficulty: 'intermediate'
            },
            {
              title: 'Advanced Problem Solving',
              description: 'Challenge yourself with complex scenarios',
              difficulty: 'advanced'
            }
          ]
        }
      });
    }, 400);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   const response = await api.get('/api/tutor/suggestions')
  //   return response.data
  // } catch (error: any) {
  //   throw new Error(error?.response?.data?.message || error.message)
  // }
}

// Description: Get initial assessment questions for new students
// Endpoint: GET /api/tutor/assessment
// Request: {}
// Response: { questions: Array<{id: string, question: string, type: string, options?: Array<string>}> }
export const getAssessmentQuestions = async () => {
  // Mocking the response - keeping this mocked as assessment might not be implemented on backend yet
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        data: {
          questions: [
            {
              id: 'algebra_basics',
              question: 'Solve for x: 2x + 5 = 13',
              type: 'multiple_choice',
              options: ['x = 4', 'x = 9', 'x = 6', 'x = 3']
            },
            {
              id: 'geometry_basics',
              question: 'What is the area of a rectangle with length 8 and width 5?',
              type: 'multiple_choice',
              options: ['40', '26', '13', '45']
            },
            {
              id: 'quadratic_recognition',
              question: 'Which of these is a quadratic equation?',
              type: 'multiple_choice',
              options: ['y = 2x + 3', 'y = x²', 'y = 5', 'y = √x']
            }
          ]
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   const response = await api.get('/api/tutor/assessment')
  //   return response.data.data
  // } catch (error: any) {
  //   throw new Error(error?.response?.data?.message || error.message)
  // }
}

// Description: Submit assessment answers
// Endpoint: POST /api/tutor/assessment/submit
// Request: { answers: Array<{questionId: string, answer: string}> }
// Response: { level: string, recommendations: Array<string>, nextSteps: string }
export const submitAssessment = async (answers: Array<{questionId: string, answer: string}>) => {
  // Mocking the response - keeping this mocked as assessment might not be implemented on backend yet
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        data: {
          level: 'intermediate',
          recommendations: [
            'Focus on quadratic equations and their graphs',
            'Practice connecting algebraic expressions to geometric shapes',
            'Explore real-world applications in architecture'
          ],
          nextSteps: 'Based on your responses, I recommend we start with exploring how quadratic equations create parabolic shapes in architecture. This will help bridge your algebra knowledge with geometric concepts.'
        }
      });
    }, 1000);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   const response = await api.post('/api/tutor/assessment/submit', { answers })
  //   return response.data.data
  // } catch (error: any) {
  //   throw new Error(error?.response?.data?.message || error.message)
  // }
}

// Description: Upload assessment file
// Endpoint: POST /api/tutor/assessment/upload
// Request: FormData with file
// Response: { success: boolean, message: string, assessmentData?: any }
export const uploadAssessment = async (file: File) => {
  // Mocking the response - keeping this mocked as file upload might not be implemented on backend yet
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Assessment file uploaded successfully',
        assessmentData: {
          level: 'intermediate',
          strengths: ['Algebraic manipulation', 'Basic geometry'],
          weaknesses: ['Quadratic equations', 'Coordinate geometry'],
          recommendations: [
            'Focus on quadratic equations and their applications',
            'Practice coordinate geometry problems',
            'Explore connections between algebra and geometry'
          ]
        }
      });
    }, 2000);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   const formData = new FormData()
  //   formData.append('assessment', file)
  //   const response = await api.post('/api/tutor/assessment/upload', formData, {
  //     headers: {
  //       'Content-Type': 'multipart/form-data'
  //     }
  //   })
  //   return response.data
  // } catch (error: any) {
  //   throw new Error(error?.response?.data?.message || error.message)
  // }
}

// Description: Get extended assessment questions
// Endpoint: GET /api/tutor/assessment/extended
// Request: {}
// Response: { questions: Array<{id: string, question: string, type: string, options?: Array<string>, category: string}> }
export const getExtendedAssessmentQuestions = async () => {
  // Mocking the response - keeping this mocked as extended assessment might not be implemented on backend yet
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        data: {
          questions: [
            {
              id: 'algebra_basics_1',
              question: 'Solve for x: 2x + 5 = 13',
              type: 'multiple_choice',
              category: 'Algebra Basics',
              options: ['x = 4', 'x = 9', 'x = 6', 'x = 3']
            },
            {
              id: 'algebra_basics_2',
              question: 'Simplify: 3(x + 2) - 2x',
              type: 'multiple_choice',
              category: 'Algebra Basics',
              options: ['x + 6', '5x + 6', 'x + 2', '3x + 4']
            },
            {
              id: 'geometry_basics_1',
              question: 'What is the area of a rectangle with length 8 and width 5?',
              type: 'multiple_choice',
              category: 'Geometry Basics',
              options: ['40', '26', '13', '45']
            },
            {
              id: 'geometry_basics_2',
              question: 'What is the perimeter of a square with side length 7?',
              type: 'multiple_choice',
              category: 'Geometry Basics',
              options: ['28', '49', '14', '21']
            },
            {
              id: 'quadratic_recognition',
              question: 'Which of these is a quadratic equation?',
              type: 'multiple_choice',
              category: 'Advanced Algebra',
              options: ['y = 2x + 3', 'y = x²', 'y = 5', 'y = √x']
            },
            {
              id: 'quadratic_solving',
              question: 'What are the solutions to x² - 5x + 6 = 0?',
              type: 'multiple_choice',
              category: 'Advanced Algebra',
              options: ['x = 2, 3', 'x = 1, 6', 'x = -2, -3', 'x = 0, 5']
            },
            {
              id: 'coordinate_geometry',
              question: 'What is the distance between points (0,0) and (3,4)?',
              type: 'multiple_choice',
              category: 'Coordinate Geometry',
              options: ['5', '7', '12', '25']
            },
            {
              id: 'functions',
              question: 'If f(x) = 2x + 1, what is f(3)?',
              type: 'multiple_choice',
              category: 'Functions',
              options: ['7', '6', '5', '8']
            }
          ]
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   const response = await api.get('/api/tutor/assessment/extended')
  //   return response.data.data
  // } catch (error: any) {
  //   throw new Error(error?.response?.data?.message || error.message)
  // }
}