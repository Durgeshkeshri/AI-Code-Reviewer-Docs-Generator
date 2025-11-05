const app = require('./app');
const config = require('./config');
const { logger } = require('./utils/logger');
const redisClient = require('./config/redis');

const PORT = config.server.port;

async function startServer() {
  try {
    // Try to connect to Redis (optional)
    logger.info('🔄 Initializing Redis connection...');
    
    try {
      await redisClient.connect();
      logger.success('✅ Redis connected successfully');
    } catch (redisError) {
      logger.error('❌ Redis connection failed:', redisError.message);
      logger.warn('⚠️  Using in-memory storage instead');
    }

    // Start HTTP server
    const server = app.listen(PORT, () => {
      logger.success(`✅ Server running on port ${PORT}`);
      logger.info(`Environment: ${config.server.env}`);
      logger.info(`Gemini Model: ${config.gemini.model}`);
      logger.info(`API URL: http://localhost:${PORT}`);
      logger.info(`Health Check: http://localhost:${PORT}/api/health`);
      
      if (!config.gemini.apiKey) {
        logger.warn('⚠️  GEMINI_API_KEY not configured!');
      }
      
      if (config.session.secret === 'dev-secret-key-change-in-production') {
        logger.warn('⚠️  Using default SESSION_SECRET (change in production)');
      }
    });

    // Graceful shutdown handler
    const gracefulShutdown = async (signal) => {
      logger.info(`${signal} received. Starting graceful shutdown...`);

      server.close(async () => {
        logger.info('✅ HTTP server closed');

        try {
          await redisClient.disconnect();
          logger.success('✅ Redis disconnected');
        } catch (error) {
          logger.error('❌ Error disconnecting Redis:', error.message);
        }

        logger.success('✅ Graceful shutdown completed');
        process.exit(0);
      });

      setTimeout(() => {
        logger.error('❌ Forced shutdown after timeout');
        process.exit(1);
      }, 10000);
    };

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

  } catch (error) {
    logger.error('❌ Failed to start server:', error.message);
    logger.error('Stack:', error.stack);
    process.exit(1);
  }

  process.on('uncaughtException', (error) => {
    logger.error('❌ Uncaught Exception:', error.message);
    logger.error('Stack:', error.stack);
    process.exit(1);
  });

  process.on('unhandledRejection', (reason, promise) => {
    logger.error('❌ Unhandled Rejection at:', promise);
    logger.error('Reason:', reason);
    process.exit(1);
  });
}

startServer();