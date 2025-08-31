const Anthropic = require('@anthropic-ai/sdk');
const User = require('../models/User');
const StudentProgress = require('../models/StudentProgress');
const ChatHistory = require('../models/ChatHistory');
const StudentWork = require('../models/StudentWork');

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

class TutorService {
  async getStudentProgress(userId) {
    try {
      let progress = await StudentProgress.findOne({ userId });
      
      if (!progress) {
        // Create initial progress for new student
        progress = new StudentProgress({
          userId,
          currentTopic: 'Introduction to Algebra & Geometry',
          completedLessons: 0,
          totalLessons: 20,
          streakDays: 0,
          confidenceLevel: 50,
          lastActiveDate: new Date()
        });
        await progress.save();
      }

      return {
        currentTopic: progress.currentTopic,
        completedLessons: progress.completedLessons,
        totalLessons: progress.totalLessons,
        streakDays: progress.streakDays,
        confidenceLevel: progress.confidenceLevel
      };
    } catch (error) {
      console.error('Error in getStudentProgress:', error);
      throw error;
    }
  }

  async getChatResponse(userId, message, conversationHistory) {
    try {
      // Get student's progress and learning context
      const progress = await this.getStudentProgress(userId);
      const user = await User.findById(userId);
      
      // Build conversation context for Claude
      const systemPrompt = `You are an adaptive math tutor helping an 18-year-old student bridge the gap between Algebra 1 and Geometry. 

Current student context:
- Topic: ${progress.currentTopic}
- Completed lessons: ${progress.completedLessons}/${progress.totalLessons}
- Confidence level: ${progress.confidenceLevel}%

Your teaching approach should be:
1. Patient and encouraging
2. Use real-world examples from architecture, design, and nature
3. Connect algebraic concepts to geometric understanding
4. Adapt to the student's learning pace
5. Provide clear mathematical explanations
6. Use age-appropriate language that respects their maturity

When providing mathematical content, format it clearly and consider including visual descriptions when helpful.`;

      // Format conversation history for Claude
      const messages = [];
      
      // Add conversation history
      conversationHistory.forEach(msg => {
        messages.push({
          role: msg.sender === 'student' ? 'user' : 'assistant',
          content: msg.content
        });
      });
      
      // Add current message
      messages.push({
        role: 'user',
        content: message
      });

      // Call Claude API
      const response = await anthropic.messages.create({
        model: 'claude-3-sonnet-20240229',
        max_tokens: 1000,
        system: systemPrompt,
        messages: messages
      });

      const aiResponse = response.content[0].text;

      // Save chat history
      const chatEntry = new ChatHistory({
        userId,
        studentMessage: message,
        tutorResponse: aiResponse,
        timestamp: new Date()
      });
      await chatEntry.save();

      // Extract math content if present (simple regex for common patterns)
      const mathContentMatch = aiResponse.match(/([y|x]\s*=\s*[^.!?]+)/i);
      const mathContent = mathContentMatch ? mathContentMatch[1].trim() : undefined;

      // Update student progress based on interaction
      await this.updateProgressFromInteraction(userId, message, aiResponse);

      return {
        content: aiResponse,
        mathContent: mathContent
      };
    } catch (error) {
      console.error('Error in getChatResponse:', error);
      throw error;
    }
  }

  async saveStudentWork(userId, content, type) {
    try {
      const work = new StudentWork({
        userId,
        content,
        type,
        timestamp: new Date()
      });
      await work.save();
      return work;
    } catch (error) {
      console.error('Error in saveStudentWork:', error);
      throw error;
    }
  }

  async getLearningsuggestions(userId) {
    try {
      const progress = await this.getStudentProgress(userId);
      const recentWork = await StudentWork.find({ userId })
        .sort({ timestamp: -1 })
        .limit(5);

      // Generate contextual suggestions based on progress
      const suggestions = [];

      if (progress.confidenceLevel < 60) {
        suggestions.push({
          title: 'Review Fundamentals',
          description: 'Let\'s strengthen your foundation with key concepts',
          difficulty: 'beginner'
        });
      }

      if (progress.currentTopic.includes('Quadratic')) {
        suggestions.push({
          title: 'Explore Parabolas in Architecture',
          description: 'Discover how parabolic shapes are used in building design',
          difficulty: 'intermediate'
        });
      }

      suggestions.push({
        title: 'Real-World Applications',
        description: 'See how math concepts apply to everyday situations',
        difficulty: 'intermediate'
      });

      if (progress.confidenceLevel > 70) {
        suggestions.push({
          title: 'Advanced Problem Solving',
          description: 'Challenge yourself with complex scenarios',
          difficulty: 'advanced'
        });
      }

      return { suggestions };
    } catch (error) {
      console.error('Error in getLearningsuggestions:', error);
      throw error;
    }
  }

  async updateProgressFromInteraction(userId, studentMessage, tutorResponse) {
    try {
      const progress = await StudentProgress.findOne({ userId });
      if (!progress) return;

      // Simple heuristics to update progress
      const today = new Date();
      const lastActive = new Date(progress.lastActiveDate);
      
      // Update streak
      const daysDiff = Math.floor((today - lastActive) / (1000 * 60 * 60 * 24));
      if (daysDiff === 1) {
        progress.streakDays += 1;
      } else if (daysDiff > 1) {
        progress.streakDays = 1;
      }

      // Update confidence based on interaction quality
      if (studentMessage.length > 50) { // Engaged response
        progress.confidenceLevel = Math.min(100, progress.confidenceLevel + 1);
      }

      progress.lastActiveDate = today;
      await progress.save();
    } catch (error) {
      console.error('Error updating progress:', error);
    }
  }
}

module.exports = new TutorService();