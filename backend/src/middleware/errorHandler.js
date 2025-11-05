const config = require('../config');

class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

function errorHandler(err, req, res, next) {
  let error = { ...err };
  error.message = err.message;
  error.statusCode = err.statusCode || 500;

  console.error('❌ Error:', err.message);
  
  if (config.server.isDevelopment) {
    console.error('📍 Stack:', err.stack);
  }

  if (err.message?.includes('API key')) {
    error.statusCode = 500;
    error.message = 'AI service configuration error. Please check API key.';
  }

  if (err.message?.includes('quota')) {
    error.statusCode = 429;
    error.message = 'AI service quota exceeded. Please try again later.';
  }

  if (err.message?.includes('Redis')) {
    error.statusCode = 503;
    error.message = 'Session service temporarily unavailable.';
  }

  if (err.name === 'ValidationError') {
    error.statusCode = 400;
    error.message = 'Invalid input data.';
  }

  const errorResponse = {
    success: false,
    error: error.message || 'Internal Server Error',
    statusCode: error.statusCode,
  };

  if (config.server.isDevelopment) {
    errorResponse.stack = err.stack;
  }

  res.status(error.statusCode).json(errorResponse);
}

function notFoundHandler(req, res, next) {
  const error = new AppError(
    `Cannot ${req.method} ${req.path} - Route not found`,
    404
  );
  next(error);
}

function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

module.exports = {
  AppError,
  errorHandler,
  notFoundHandler,
  asyncHandler,
};
