const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const session = require('express-session');
const RedisStore = require('connect-redis').default;
const config = require('./config');
const redisClient = require('./config/redis');
const { logger, requestLogger } = require('./utils/logger');
const {
  errorHandler,
  notFoundHandler,
} = require('./middleware/errorHandler');
const { rateLimiter, strictRateLimiter } = require('./middleware/rateLimiter');
const { sanitizeRequestBody } = require('./middleware/validator');

const codeRoutes = require('./routes/code.routes');
const healthRoutes = require('./routes/health.routes');

const app = express();

// Security middleware
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  })
);

// CORS configuration
app.use(
  cors({
    origin: config.cors.origin,
    credentials: config.cors.credentials,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Body parsing middleware
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// Sanitize request body
app.use(sanitizeRequestBody);

// Logging middleware
if (config.server.isDevelopment) {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

app.use(requestLogger);

// Session middleware - Initialize immediately with fallback
let sessionMiddleware;

try {
  const client = redisClient.getClient();
  
  if (client && redisClient.isConnected) {
    const redisStore = new RedisStore({
      client,
      prefix: 'sess:',
      ttl: 86400,
    });

    sessionMiddleware = session({
      store: redisStore,
      secret: config.session.secret,
      name: config.session.name,
      resave: false,
      saveUninitialized: false,
      cookie: config.session.cookie,
      rolling: true,
    });

    logger.success('✅ Session store configured with Redis');
  } else {
    throw new Error('Redis not connected');
  }
} catch (error) {
  logger.warn('⚠️  Redis unavailable, using in-memory session store');

  sessionMiddleware = session({
    secret: config.session.secret,
    name: config.session.name,
    resave: false,
    saveUninitialized: false,
    cookie: config.session.cookie,
    rolling: true,
  });
}

// Apply session middleware
app.use(sessionMiddleware);

// Rate limiting middleware (applied to specific routes)
app.use('/api/analyze', strictRateLimiter);
app.use('/api/generate-docs', strictRateLimiter);
app.use('/api/explain', strictRateLimiter);

// Apply general rate limiter to all API routes
app.use('/api', rateLimiter);

// Routes
app.use('/api/health', healthRoutes);
app.use('/api', codeRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'AI Code Reviewer API',
    version: '1.0.0',
    documentation: {
      analyze: 'POST /api/analyze',
      generateDocs: 'POST /api/generate-docs',
      explain: 'POST /api/explain',
      history: 'GET /api/history',
      health: 'GET /api/health',
      languages: 'GET /api/languages',
    },
    info: {
      geminiModel: config.gemini.model,
      supportedLanguages: config.codeAnalysis.supportedLanguages,
      maxCodeLength: config.codeAnalysis.maxCodeLength,
      rateLimit: `${config.rateLimit.maxRequests} requests per ${config.rateLimit.windowMs / 1000}s`,
    },
  });
});

// 404 handler
app.use(notFoundHandler);

// Error handler
app.use(errorHandler);

module.exports = app;