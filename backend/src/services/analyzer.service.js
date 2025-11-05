const geminiService = require('./gemini.service');
const prompts = require('../utils/prompts');
const { logger } = require('../utils/logger');
const config = require('../config');

class AnalyzerService {
  async analyzeCode(code, language) {
    try {
      logger.info(`Analyzing ${language} code (${code.length} characters)`);

      const prompt = prompts.analyze(code, language);
      const analysis = await geminiService.generateJSON(prompt);

      const enrichedAnalysis = this.enrichAnalysis(analysis, code, language);

      logger.success('Code analysis completed');
      return enrichedAnalysis;
      
    } catch (error) {
      logger.error('Code analysis failed:', error.message);
      throw error;
    }
  }

  async generateDocumentation(code, language, docType) {
    try {
      logger.info(`Generating ${docType} documentation for ${language} code`);

      let prompt;
      if (docType === 'readme') {
        prompt = prompts.generateReadme(code, language);
      } else {
        prompt = prompts.generateInlineComments(code, language);
      }

      const documentation = await geminiService.generateContent(prompt);

      logger.success('Documentation generated');

      return {
        documentation,
        docType,
        language,
        codeLength: code.length,
        lines: code.split('\n').length,
        generatedAt: new Date().toISOString(),
      };
      
    } catch (error) {
      logger.error('Documentation generation failed:', error.message);
      throw error;
    }
  }

  async explainCode(code, language) {
    try {
      logger.info(`Explaining ${language} code`);

      const prompt = prompts.explain(code, language);
      const explanation = await geminiService.generateJSON(prompt);

      logger.success('Code explanation generated');

      return {
        ...explanation,
        language,
        codeLength: code.length,
        lines: code.split('\n').length,
        generatedAt: new Date().toISOString(),
      };
      
    } catch (error) {
      logger.error('Code explanation failed:', error.message);
      throw error;
    }
  }

  enrichAnalysis(analysis, code, language) {
    const lines = code.split('\n').length;
    const characters = code.length;

    const issuesBySeverity = this.categorizeIssues(analysis.issues || []);

    const complexity = this.calculateComplexity(code);

    const recommendations = this.generateRecommendations(
      analysis,
      issuesBySeverity
    );

    return {
      ...analysis,
      language,
      lines,
      metadata: {
        language,
        lines,
        characters,
        analyzedAt: new Date().toISOString(),
        complexity,
        issuesBySeverity,
        totalIssues: (analysis.issues || []).length,
        criticalIssues: issuesBySeverity.high.length,
      },
      recommendations,
    };
  }

  categorizeIssues(issues) {
    return {
      high: issues.filter((issue) => issue.severity === 'high'),
      medium: issues.filter((issue) => issue.severity === 'medium'),
      low: issues.filter((issue) => issue.severity === 'low'),
    };
  }

  calculateComplexity(code) {
    const lines = code.split('\n').length;
    
    const controlStructures = (
      code.match(/\b(if|else|for|while|switch|case|try|catch|finally)\b/g) || []
    ).length;

    const functions = (
      code.match(/\b(function|def|public|private|protected)\s+\w+/g) || []
    ).length;

    const classes = (code.match(/\bclass\s+\w+/g) || []).length;

    const complexityScore = controlStructures + functions * 2 + classes * 3;

    let level = 'simple';
    if (complexityScore > 20 || lines > 200) {
      level = 'complex';
    } else if (complexityScore > 10 || lines > 100) {
      level = 'moderate';
    }

    return {
      level,
      score: complexityScore,
      metrics: {
        lines,
        controlStructures,
        functions,
        classes,
      },
    };
  }

  generateRecommendations(analysis, issuesBySeverity) {
    const recommendations = [];
    const qualityScore = analysis.qualityScore || 0;

    if (qualityScore < 50) {
      recommendations.push(
        '⚠️ Code quality is below acceptable standards. Consider a major refactoring.'
      );
    } else if (qualityScore < 70) {
      recommendations.push(
        '📊 Code quality needs improvement. Address high-severity issues first.'
      );
    } else if (qualityScore < 85) {
      recommendations.push(
        '✅ Code quality is good. Focus on minor improvements and style consistency.'
      );
    } else {
      recommendations.push(
        '🌟 Excellent code quality! Maintain current standards.'
      );
    }

    if (issuesBySeverity.high.length > 0) {
      recommendations.push(
        `🔴 Fix ${issuesBySeverity.high.length} critical issue${issuesBySeverity.high.length > 1 ? 's' : ''} immediately.`
      );
    }

    if (issuesBySeverity.medium.length >= 3) {
      recommendations.push(
        `🟡 Multiple medium-severity issues detected. Plan a refactoring session.`
      );
    }

    const securityIssues = (analysis.issues || []).filter(
      (i) => i.type === 'security'
    );
    if (securityIssues.length > 0) {
      recommendations.push(
        `🔒 ${securityIssues.length} security vulnerability${securityIssues.length > 1 ? 'ies' : 'y'} found. Address immediately!`
      );
    }

    const performanceIssues = (analysis.issues || []).filter(
      (i) => i.type === 'performance'
    );
    if (performanceIssues.length >= 2) {
      recommendations.push(
        `⚡ Performance optimizations recommended for better efficiency.`
      );
    }

    return recommendations;
  }

  getSupportedLanguages() {
    return config.codeAnalysis.supportedLanguages;
  }

  isLanguageSupported(language) {
    return config.codeAnalysis.supportedLanguages.includes(
      language.toLowerCase()
    );
  }
}

module.exports = new AnalyzerService();
