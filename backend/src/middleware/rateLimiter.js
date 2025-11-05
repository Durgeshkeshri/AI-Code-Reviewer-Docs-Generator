const rateLimit = require('express-rate-limit');
const RedisStore = require('rate-limit-redis');
const config = require('../config');
const redisClient = require('../config/redis');

function createRateLimiter() {
  let limiter;

  try {
    const client = redisClient.getClient();
    
    limiter = rateLimit({
      windowMs: config.rateLimit.windowMs,
      max: config.rateLimit.maxRequests,
      standardHeaders: true,
      legacyHeaders: false,
      
      store: new RedisStore({
        client,
        prefix: 'rl:',
        sendCommand: (...args) => client.sendCommand(args),
      }),

      message: {
        success: false,
        error: config.rateLimit.message,
        retryAfter: Math.ceil(config.rateLimit.windowMs / 1000),
      },

      handler: (req, res) => {
        console.warn('⚠️  Rate limit exceeded for IP:', req.ip);
        res.status(429).json({
          success: false,
          error: 'Too many requests',
          message: `Rate limit exceeded. Maximum ${config.rateLimit.maxRequests} requests per ${config.rateLimit.windowMs / 1000} seconds.`,
          retryAfter: Math.ceil(config.rateLimit.windowMs / 1000),
        });
      },

      skipFailedRequests: false,
      skipSuccessfulRequests: false,
    });

    console.log('✅ Rate limiter configured with Redis store');
    
  } catch (error) {
    console.warn('⚠️  Redis unavailable, using in-memory rate limiter');
    
    limiter = rateLimit({
      windowMs: config.rateLimit.windowMs,
      max: config.rateLimit.maxRequests,
      standardHeaders: true,
      legacyHeaders: false,

      message: {
        success: false,
        error: config.rateLimit.message,
        retryAfter: Math.ceil(config.rateLimit.windowMs / 1000),
      },

      handler: (req, res) => {
        res.status(429).json({
          success: false,
          error: 'Too many requests',
          message: `Rate limit exceeded. Maximum ${config.rateLimit.maxRequests} requests per ${config.rateLimit.windowMs / 1000} seconds.`,
          retryAfter: Math.ceil(config.rateLimit.windowMs / 1000),
        });
      },
    });
  }

  return limiter;
}

function createStrictRateLimiter() {
  return rateLimit({
    windowMs: config.rateLimit.windowMs,
    max: Math.floor(config.rateLimit.maxRequests / 2),
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      error: 'Rate limit exceeded for analysis operations',
      retryAfter: Math.ceil(config.rateLimit.windowMs / 1000),
    },
    handler: (req, res) => {
      res.status(429).json({
        success: false,
        error: 'Analysis rate limit exceeded',
        message: `Too many analysis requests. Please wait ${Math.ceil(config.rateLimit.windowMs / 1000)} seconds.`,
        retryAfter: Math.ceil(config.rateLimit.windowMs / 1000),
      });
    },
  });
}

module.exports = {
  rateLimiter: createRateLimiter(),
  strictRateLimiter: createStrictRateLimiter(),
};
