const config = require('../config');
const { AppError } = require('./errorHandler');

function validateCodeRequest(req, res, next) {
  const { code, language } = req.body;
  const errors = [];

  if (!code) {
    errors.push('Code is required');
  } else if (typeof code !== 'string') {
    errors.push('Code must be a string');
  } else if (code.trim().length === 0) {
    errors.push('Code cannot be empty');
  } else if (code.length > config.codeAnalysis.maxCodeLength) {
    errors.push(`Code is too long (max ${config.codeAnalysis.maxCodeLength} characters)`);
  }

  if (!language) {
    errors.push('Language is required');
  } else if (!config.codeAnalysis.supportedLanguages.includes(language.toLowerCase())) {
    errors.push(`Language must be one of: ${config.codeAnalysis.supportedLanguages.join(', ')}`);
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: errors,
      supportedLanguages: config.codeAnalysis.supportedLanguages,
    });
  }

  req.body.language = language.toLowerCase();

  next();
}

function validateDocumentationRequest(req, res, next) {
  const { code, language, docType } = req.body;
  const errors = [];

  if (!code) {
    errors.push('Code is required');
  } else if (typeof code !== 'string') {
    errors.push('Code must be a string');
  } else if (code.trim().length === 0) {
    errors.push('Code cannot be empty');
  } else if (code.length > config.codeAnalysis.maxCodeLength) {
    errors.push(`Code is too long (max ${config.codeAnalysis.maxCodeLength} characters)`);
  }

  if (!language) {
    errors.push('Language is required');
  } else if (!config.codeAnalysis.supportedLanguages.includes(language.toLowerCase())) {
    errors.push(`Language must be one of: ${config.codeAnalysis.supportedLanguages.join(', ')}`);
  }

  if (!docType) {
    errors.push('Documentation type is required');
  } else if (!config.codeAnalysis.documentationTypes.includes(docType.toLowerCase())) {
    errors.push(`Documentation type must be one of: ${config.codeAnalysis.documentationTypes.join(', ')}`);
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: errors,
      supportedLanguages: config.codeAnalysis.supportedLanguages,
      supportedDocTypes: config.codeAnalysis.documentationTypes,
    });
  }

  req.body.language = language.toLowerCase();
  req.body.docType = docType.toLowerCase();

  next();
}

function validateExplanationRequest(req, res, next) {
  validateCodeRequest(req, res, next);
}

function sanitizeInput(input) {
  if (typeof input !== 'string') return input;
  
  return input.replace(/\0/g, '');
}

function sanitizeRequestBody(req, res, next) {
  if (req.body && typeof req.body === 'object') {
    Object.keys(req.body).forEach((key) => {
      if (typeof req.body[key] === 'string') {
        req.body[key] = sanitizeInput(req.body[key]);
      }
    });
  }
  next();
}

module.exports = {
  validateCodeRequest,
  validateDocumentationRequest,
  validateExplanationRequest,
  sanitizeRequestBody,
};
