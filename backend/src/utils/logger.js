const config = require('../config');

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  
  black: '\x1b[30m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',
  
  bgRed: '\x1b[41m',
  bgGreen: '\x1b[42m',
  bgYellow: '\x1b[43m',
  bgBlue: '\x1b[44m',
};

function getTimestamp() {
  return new Date().toISOString();
}

function formatMessage(level, color, ...args) {
  const timestamp = getTimestamp();
  const prefix = `${color}${level}${colors.reset}`;
  const timePrefix = `${colors.dim}[${timestamp}]${colors.reset}`;
  
  return [timePrefix, prefix, ...args];
}

const logger = {
  info: (...args) => {
    console.log(...formatMessage('ℹ INFO', colors.cyan, ...args));
  },

  success: (...args) => {
    console.log(...formatMessage('✓ SUCCESS', colors.green, ...args));
  },

  warn: (...args) => {
    console.warn(...formatMessage('⚠ WARN', colors.yellow, ...args));
  },

  error: (...args) => {
    console.error(...formatMessage('✖ ERROR', colors.red, ...args));
  },

  debug: (...args) => {
    if (config.server.isDevelopment) {
      console.log(...formatMessage('⚙ DEBUG', colors.magenta, ...args));
    }
  },

  http: (method, path, status, duration) => {
    const statusColor = status >= 500 ? colors.red :
                       status >= 400 ? colors.yellow :
                       status >= 300 ? colors.cyan :
                       colors.green;
    
    console.log(
      colors.dim + `[${getTimestamp()}]` + colors.reset,
      colors.bright + method + colors.reset,
      path,
      statusColor + status + colors.reset,
      colors.dim + `${duration}ms` + colors.reset
    );
  },

  system: (event, ...args) => {
    console.log(...formatMessage(`🖥 ${event}`, colors.blue, ...args));
  },

  ai: (operation, ...args) => {
    console.log(...formatMessage(`🤖 ${operation}`, colors.magenta, ...args));
  },

  db: (operation, ...args) => {
    console.log(...formatMessage(`💾 ${operation}`, colors.cyan, ...args));
  },
};

function requestLogger(req, res, next) {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.http(req.method, req.path, res.statusCode, duration);
  });
  
  next();
}

module.exports = {
  logger,
  requestLogger,
};
