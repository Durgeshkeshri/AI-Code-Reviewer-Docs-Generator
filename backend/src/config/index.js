require('dotenv').config();

const config = {
  server: {
    port: parseInt(process.env.PORT) || 5000,
    env: process.env.NODE_ENV || 'development',
    isDevelopment: process.env.NODE_ENV === 'development',
    isProduction: process.env.NODE_ENV === 'production',
  },

  gemini: {
    apiKey: process.env.GEMINI_API_KEY,
    model: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
    config: {
      temperature: 0.7,
      topP: 0.95,
      topK: 40,
      maxOutputTokens: 8192,
    },
  },

  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT) || 6379,
    password: process.env.REDIS_PASSWORD || undefined,
    db: parseInt(process.env.REDIS_DB) || 0,
    retryStrategy: (times) => {
      const delay = Math.min(times * 50, 2000);
      return delay;
    },
  },

  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true,
  },

  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 60000,
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 10,
    message: 'Too many requests from this IP, please try again later.',
  },

  session: {
    secret: process.env.SESSION_SECRET || 'dev-secret-key-change-in-production',
    name: 'ai-code-reviewer.sid',
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: parseInt(process.env.SESSION_MAX_AGE) || 24 * 60 * 60 * 1000,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    },
  },

  codeAnalysis: {
    maxCodeLength: parseInt(process.env.MAX_CODE_LENGTH) || 10000,
    historyLimit: parseInt(process.env.HISTORY_LIMIT) || 10,
    supportedLanguages: ['javascript', 'python', 'java'],
    documentationTypes: ['readme', 'inline'],
  },
};

function validateConfig() {
  const errors = [];

  if (!config.gemini.apiKey) {
    errors.push('GEMINI_API_KEY is required');
  }

  if (!config.session.secret || config.session.secret === 'dev-secret-key-change-in-production') {
    if (config.server.isProduction) {
      errors.push('SESSION_SECRET must be changed in production');
    }
  }

  if (errors.length > 0) {
    console.error('❌ Configuration Errors:');
    errors.forEach((error) => console.error(`  - ${error}`));
    if (config.server.isProduction) {
      process.exit(1);
    }
  }
}

validateConfig();

module.exports = config;
