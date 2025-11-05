const { GoogleGenerativeAI } = require('@google/generative-ai');
const config = require('../config');
const { logger } = require('../utils/logger');
const { AppError } = require('../middleware/errorHandler');

class GeminiService {
  constructor() {
    if (!config.gemini.apiKey) {
      throw new Error('GEMINI_API_KEY is not configured');
    }

    this.genAI = new GoogleGenerativeAI(config.gemini.apiKey);

    this.model = this.genAI.getGenerativeModel({
      model: config.gemini.model,
      generationConfig: config.gemini.config,
    });

    logger.success(`Gemini AI initialized with model: ${config.gemini.model}`);
  }

  async generateContent(prompt) {
    try {
      logger.ai('Generating content...');

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      logger.ai('Content generated successfully');
      return text;

    } catch (error) {
      logger.error('Gemini API Error:', error.message);

      if (error.message?.includes('API_KEY_INVALID')) {
        throw new AppError('Invalid API key configuration', 500);
      }

      if (error.message?.includes('quota') || error.message?.includes('RESOURCE_EXHAUSTED')) {
        throw new AppError('API quota exceeded. Please try again later.', 429);
      }

      if (error.message?.includes('SAFETY')) {
        throw new AppError('Content blocked by safety filters', 400);
      }

      throw new AppError('Failed to generate AI response', 500);
    }
  }

  parseJSONResponse(text) {
    try {
      let cleanText = text
        .replace(/\`\`\`/g, '')
        .replace(/\`\`\`\s*/g, '')
        .trim();


      const jsonMatch = cleanText.match(/\{[\s\S]*\}/);

      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }

      return JSON.parse(cleanText);

    } catch (error) {
      logger.error('Failed to parse JSON response:', text.substring(0, 200));
      throw new AppError('Invalid AI response format. Please try again.', 500);
    }
  }

  async generateJSON(prompt) {
    const text = await this.generateContent(prompt);
    return this.parseJSONResponse(text);
  }

  async checkConnection() {
    try {
      logger.ai('Checking Gemini API connection...');

      await this.generateContent('Test connection. Respond with: OK');

      logger.success('Gemini API connection OK');
      return true;

    } catch (error) {
      logger.error('Gemini API connection failed:', error.message);
      return false;
    }
  }

  getModelInfo() {
    return {
      model: config.gemini.model,
      config: config.gemini.config,
    };
  }
}

module.exports = new GeminiService();