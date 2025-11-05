const express = require('express');
const router = express.Router();
const analyzerService = require('../services/analyzer.service');
const config = require('../config');
const { logger } = require('../utils/logger');
const { asyncHandler } = require('../middleware/errorHandler');
const {
  validateCodeRequest,
  validateDocumentationRequest,
  validateExplanationRequest,
} = require('../middleware/validator');

// Initialize history in session
function initHistory(req) {
  if (!req.session) {
    logger.warn('⚠️  No session available, using empty history');
    // Create a temporary session-like object
    req.session = { history: [] };
    return;
  }
  if (!req.session.history) {
    req.session.history = [];
    logger.debug('📝 Initialized new history array in session');
  }
}

// Add item to history
function addToHistory(req, data) {
  initHistory(req);

  const historyItem = {
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    code: data.code
      ? data.code.substring(0, 100) + (data.code.length > 100 ? '...' : '')
      : '',
    language: data.language,
    timestamp: new Date().toISOString(),
    qualityScore: data.qualityScore || null,
    type: data.type || 'analysis',
  };

  req.session.history.unshift(historyItem);

  // Keep only last N items
  if (req.session.history.length > config.codeAnalysis.historyLimit) {
    req.session.history = req.session.history.slice(
      0,
      config.codeAnalysis.historyLimit
    );
  }

  // Save session explicitly
  if (req.session.save) {
    req.session.save((err) => {
      if (err) {
        logger.error('Failed to save session:', err.message);
      } else {
        logger.info(`✅ History saved: ${req.session.history.length} items`);
      }
    });
  }
}

// Analyze code
router.post(
  '/analyze',
  validateCodeRequest,
  asyncHandler(async (req, res) => {
    const { code, language } = req.body;

    logger.info(`📊 Analysis request: ${language}, ${code.length} chars`);

    const result = await analyzerService.analyzeCode(code, language);

    // Add to history
    addToHistory(req, { 
      code, 
      language, 
      qualityScore: result.qualityScore,
      type: 'analysis'
    });

    res.json({
      success: true,
      data: result,
    });
  })
);

// Generate documentation
router.post(
  '/generate-docs',
  validateDocumentationRequest,
  asyncHandler(async (req, res) => {
    const { code, language, docType } = req.body;

    logger.info(
      `📚 Documentation request: ${docType} for ${language}, ${code.length} chars`
    );

    const result = await analyzerService.generateDocumentation(
      code,
      language,
      docType
    );

    // Add to history
    addToHistory(req, { 
      code, 
      language,
      type: 'documentation'
    });

    res.json({
      success: true,
      data: result,
    });
  })
);

// Explain code
router.post(
  '/explain',
  validateExplanationRequest,
  asyncHandler(async (req, res) => {
    const { code, language } = req.body;

    logger.info(`💡 Explanation request: ${language}, ${code.length} chars`);

    const result = await analyzerService.explainCode(code, language);

    // Add to history
    addToHistory(req, { 
      code, 
      language,
      type: 'explanation'
    });

    res.json({
      success: true,
      data: result,
    });
  })
);

// Get history
router.get('/history', (req, res) => {
  initHistory(req);

  logger.info(`📜 History request: ${req.session.history.length} items`);

  res.json({
    success: true,
    data: {
      analyses: req.session.history,
      total: req.session.history.length,
      limit: config.codeAnalysis.historyLimit,
    },
  });
});

// Clear history
router.delete('/history', (req, res) => {
  if (req.session && req.session.history) {
    req.session.history = [];
    
    // Save session explicitly
    if (req.session.save) {
      req.session.save((err) => {
        if (err) {
          logger.error('Failed to save session:', err.message);
        } else {
          logger.info('🗑️  Session history cleared');
        }
      });
    }
  }

  res.json({
    success: true,
    message: 'History cleared successfully',
  });
});

// Get supported languages
router.get('/languages', (req, res) => {
  const languages = analyzerService.getSupportedLanguages();

  res.json({
    success: true,
    data: {
      languages,
      total: languages.length,
    },
  });
});

module.exports = router;