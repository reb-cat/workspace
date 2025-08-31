const express = require('express');
const router = express.Router();
const tutorService = require('../services/tutorService');
const auth = require('./middleware/auth');

// Get student progress
router.get('/progress', auth, async (req, res) => {
  try {
    const progress = await tutorService.getStudentProgress(req.user.id);
    res.json({
      success: true,
      data: progress
    });
  } catch (error) {
    console.error('Error getting student progress:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get student progress'
    });
  }
});

// Send chat message and get AI response
router.post('/chat', auth, async (req, res) => {
  try {
    const { message, conversationHistory } = req.body;
    
    if (!message) {
      return res.status(400).json({
        success: false,
        message: 'Message is required'
      });
    }

    const response = await tutorService.getChatResponse(
      req.user.id,
      message,
      conversationHistory || []
    );
    
    res.json({
      success: true,
      data: response
    });
  } catch (error) {
    console.error('Error getting chat response:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get chat response'
    });
  }
});

// Save student work
router.post('/save-work', auth, async (req, res) => {
  try {
    const { content, type } = req.body;
    
    if (!content || !type) {
      return res.status(400).json({
        success: false,
        message: 'Content and type are required'
      });
    }

    await tutorService.saveStudentWork(req.user.id, content, type);
    
    res.json({
      success: true,
      message: 'Work saved successfully'
    });
  } catch (error) {
    console.error('Error saving student work:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to save work'
    });
  }
});

// Get learning suggestions
router.get('/suggestions', auth, async (req, res) => {
  try {
    const suggestions = await tutorService.getLearningsuggestions(req.user.id);
    res.json({
      success: true,
      data: suggestions
    });
  } catch (error) {
    console.error('Error getting learning suggestions:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get learning suggestions'
    });
  }
});

module.exports = router;