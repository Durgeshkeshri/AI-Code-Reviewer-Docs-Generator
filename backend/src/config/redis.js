const { createClient } = require('redis');

const config = require('./index');

class RedisClient {
  constructor() {
    this.client = null;
    this.isConnected = false;
  }

  async connect() {
    try {
      this.client = createClient({
        socket: {
          host: config.redis.host,
          port: config.redis.port,
          reconnectStrategy: config.redis.retryStrategy,
        },
        password: config.redis.password,
        database: config.redis.db,
      });

      this.client.on('error', (err) => {
        console.error('❌ Redis Client Error:', err.message);
        this.isConnected = false;
      });

      this.client.on('connect', () => {
        console.log('🔄 Connecting to Redis...');
      });

      this.client.on('ready', () => {
        console.log('✅ Redis connected successfully');
        this.isConnected = true;
      });

      this.client.on('reconnecting', () => {
        console.log('🔄 Redis reconnecting...');
      });

      this.client.on('end', () => {
        console.log('⚠️  Redis connection closed');
        this.isConnected = false;
      });

      await this.client.connect();

      return this.client;
    } catch (error) {
      console.error('❌ Failed to connect to Redis:', error.message);
      console.log('⚠️  Application will use in-memory storage as fallback');
      throw error;
    }
  }

  getClient() {
    if (!this.client || !this.isConnected) {
      throw new Error('Redis client is not connected');
    }
    return this.client;
  }

  async disconnect() {
    if (this.client) {
      await this.client.quit();
      console.log('✅ Redis disconnected gracefully');
    }
  }

  async ping() {
    try {
      if (!this.client || !this.isConnected) {
        return false;
      }
      const result = await this.client.ping();
      return result === 'PONG';
    } catch (error) {
      console.error('❌ Redis ping failed:', error.message);
      return false;
    }
  }

  async healthCheck() {
    try {
      if (!this.isConnected) {
        return {
          status: 'disconnected',
          message: 'Redis is not connected',
        };
      }

      const isPingSuccessful = await this.ping();

      if (isPingSuccessful) {
        return {
          status: 'healthy',
          message: 'Redis is operational',
        };
      } else {
        return {
          status: 'unhealthy',
          message: 'Redis ping failed',
        };
      }
    } catch (error) {
      return {
        status: 'error',
        message: error.message,
      };
    }
  }

  getStatus() {
    return {
      connected: this.isConnected,
      host: config.redis.host,
      port: config.redis.port,
    };
  }
}

const redisClient = new RedisClient();

module.exports = redisClient;
