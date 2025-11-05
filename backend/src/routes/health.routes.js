const express = require('express');
const router = express.Router();
const geminiService = require('../services/gemini.service');
const redisClient = require('../config/redis');
const config = require('../config');
const { asyncHandler } = require('../middleware/errorHandler');

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const healthCheck = {
      status: 'OK',
      timestamp: new Date().toISOString(),
      uptime: Math.floor(process.uptime()),
      environment: config.server.env,
      version: '1.0.0',
      services: {
        api: 'operational',
        gemini: 'checking...',
        redis: 'checking...',
      },
    };

    try {
      const geminiStatus = await geminiService.checkConnection();
      healthCheck.services.gemini = geminiStatus ? 'operational' : 'degraded';

      const redisHealth = await redisClient.healthCheck();
      healthCheck.services.redis =
        redisHealth.status === 'healthy' ? 'operational' : 'degraded';

      if (
        healthCheck.services.gemini === 'degraded' ||
        healthCheck.services.redis === 'degraded'
      ) {
        healthCheck.status = 'DEGRADED';
      }

      res.status(200).json({
        success: true,
        data: healthCheck,
      });
    } catch (error) {
      healthCheck.status = 'ERROR';
      healthCheck.services.gemini = 'unavailable';
      healthCheck.services.redis = 'unavailable';
      healthCheck.error = error.message;

      res.status(503).json({
        success: false,
        data: healthCheck,
      });
    }
  })
);

router.get('/redis', async (req, res) => {
  try {
    const redisHealth = await redisClient.healthCheck();
    const status = redisClient.getStatus();

    const info = {
      ...redisHealth,
      connection: status,
      timestamp: new Date().toISOString(),
    };

    res.json({
      success: true,
      data: info,
    });
  } catch (error) {
    res.status(503).json({
      success: false,
      error: 'Redis health check failed',
      message: error.message,
    });
  }
});

router.get(
  '/gemini',
  asyncHandler(async (req, res) => {
    const isConnected = await geminiService.checkConnection();
    const modelInfo = geminiService.getModelInfo();

    res.json({
      success: true,
      data: {
        status: isConnected ? 'operational' : 'unavailable',
        model: modelInfo.model,
        config: modelInfo.config,
        timestamp: new Date().toISOString(),
      },
    });
  })
);

router.get('/system', (req, res) => {
  const used = process.memoryUsage();
  const memory = {};

  for (let key in used) {
    memory[key] = `${Math.round((used[key] / 1024 / 1024) * 100) / 100} MB`;
  }

  res.json({
    success: true,
    data: {
      uptime: Math.floor(process.uptime()),
      memory,
      node: process.version,
      platform: process.platform,
      timestamp: new Date().toISOString(),
    },
  });
});

router.get('/config', (req, res) => {
  res.json({
    success: true,
    data: {
      environment: config.server.env,
      supportedLanguages: config.codeAnalysis.supportedLanguages,
      maxCodeLength: config.codeAnalysis.maxCodeLength,
      historyLimit: config.codeAnalysis.historyLimit,
      rateLimit: {
        windowMs: config.rateLimit.windowMs,
        maxRequests: config.rateLimit.maxRequests,
      },
      geminiModel: config.gemini.model,
      timestamp: new Date().toISOString(),
    },
  });
});

module.exports = router;
