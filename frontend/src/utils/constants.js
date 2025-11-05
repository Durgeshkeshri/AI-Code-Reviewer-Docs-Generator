export const API_ENDPOINTS = {
  ANALYZE: '/analyze',
  GENERATE_DOCS: '/generate-docs',
  EXPLAIN: '/explain',
  HISTORY: '/history',
  HEALTH: '/health',
  LANGUAGES: '/languages',
};

export const SUPPORTED_LANGUAGES = [
  { 
    value: 'javascript', 
    label: 'JavaScript', 
    icon: '🟨',
    extension: 'js',
  },
  { 
    value: 'python', 
    label: 'Python', 
    icon: '🐍',
    extension: 'py',
  },
  { 
    value: 'java', 
    label: 'Java', 
    icon: '☕',
    extension: 'java',
  },
];

export const DOC_TYPES = [
  {
    value: 'readme',
    label: 'README.md',
    description: 'Generate comprehensive project documentation',
    icon: '📄',
  },
  {
    value: 'inline',
    label: 'Inline Comments',
    description: 'Add detailed code comments',
    icon: '💬',
  },
];

export const QUALITY_RANGES = {
  poor: {
    min: 0,
    max: 49,
    label: 'Poor',
    textColor: 'text-red-500',
    bgColor: 'bg-red-500',
    description: 'Code needs significant improvements',
  },
  fair: {
    min: 50,
    max: 69,
    label: 'Fair',
    textColor: 'text-yellow-400',
    bgColor: 'bg-yellow-400',
    description: 'Code is functional but has issues',
  },
  good: {
    min: 70,
    max: 84,
    label: 'Good',
    textColor: 'text-blue-400',
    bgColor: 'bg-blue-400',
    description: 'Code quality is good',
  },
  excellent: {
    min: 85,
    max: 100,
    label: 'Excellent',
    textColor: 'text-green-400',
    bgColor: 'bg-green-400',
    description: 'Code quality is excellent',
  },
};

export const COMPLEXITY_LEVELS = {
  simple: {
    label: 'Simple',
    color: 'text-green-500',
    description: 'Easy to understand and maintain',
  },
  moderate: {
    label: 'Moderate',
    color: 'text-blue-400',
    description: 'Reasonably complex',
  },
  complex: {
    label: 'Complex',
    color: 'text-red-400',
    description: 'Requires careful attention',
  },
};

export const SEVERITY_CONFIG = {
  high: {
    label: 'High Severity',
    textColor: 'text-red-400',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/20',
    icon: '🔴',
  },
  medium: {
    label: 'Medium Severity',
    textColor: 'text-yellow-400',
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/20',
    icon: '🟡',
  },
  low: {
    label: 'Low Severity',
    textColor: 'text-slate-400',
    bgColor: 'bg-slate-900/20',
    borderColor: 'border-slate-800/30',
    icon: '⚪',
  },
};

export const ISSUE_TYPES = {
  bug: {
    label: 'Bug',
    color: 'text-red-400',
    icon: '🐛',
  },
  security: {
    label: 'Security',
    color: 'text-yellow-400',
    icon: '🔒',
  },
  performance: {
    label: 'Performance',
    color: 'text-blue-400',
    icon: '⚡',
  },
  style: {
    label: 'Style',
    color: 'text-slate-400',
    icon: '🎨',
  },
  best_practice: {
    label: 'Best Practice',
    color: 'text-green-400',
    icon: '✨',
  },
};

export const SAMPLE_CODE = {
  javascript: `function calculateTotal(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].price * items[i].quantity;
  }
  return total;
}

const cart = [
  { name: 'Book', price: 12.99, quantity: 2 },
  { name: 'Pen', price: 1.99, quantity: 5 }
];

console.log('Total:', calculateTotal(cart));`,

  python: `def calculate_total(items):
    total = 0
    for item in items:
        total += item['price'] * item['quantity']
    return total

cart = [
    {'name': 'Book', 'price': 12.99, 'quantity': 2},
    {'name': 'Pen', 'price': 1.99, 'quantity': 5}
]

print('Total:', calculate_total(cart))`,

  java: `public class ShoppingCart {
    public static double calculateTotal(Item[] items) {
        double total = 0;
        for (Item item : items) {
            total += item.price * item.quantity;
        }
        return total;
    }
    
    public static void main(String[] args) {
        Item[] cart = {
            new Item("Book", 12.99, 2),
            new Item("Pen", 1.99, 5)
        };
        System.out.println("Total: " + calculateTotal(cart));
    }
}`,
};

export const RATE_LIMIT_INFO = {
  MAX_REQUESTS: 10,
  WINDOW_MS: 60000,
  MESSAGE: 'You can make up to 10 analysis requests per minute.',
};

export const SUCCESS_MESSAGES = {
  ANALYSIS_COMPLETE: 'Code analysis completed successfully!',
  DOCS_GENERATED: 'Documentation generated successfully!',
  EXPLANATION_READY: 'Code explanation is ready!',
  HISTORY_CLEARED: 'History cleared successfully!',
  COPIED: 'Copied to clipboard!',
};

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  INVALID_CODE: 'Please enter valid code to analyze.',
  RATE_LIMIT: 'Rate limit exceeded. Please wait a moment.',
  UNKNOWN_ERROR: 'An unexpected error occurred.',
  EMPTY_CODE: 'Please enter some code to analyze.',
  API_UNAVAILABLE: 'API is currently unavailable.',
};

export const LOADING_MESSAGES = {
  ANALYZING: 'Analyzing your code...',
  GENERATING_DOCS: 'Generating documentation...',
  EXPLAINING: 'Explaining your code...',
  LOADING_HISTORY: 'Loading history...',
  PROCESSING: 'Processing your request...',
};

export const APP_CONFIG = {
  NAME: process.env.REACT_APP_NAME || 'AI Code Reviewer',
  VERSION: process.env.REACT_APP_VERSION || '1.0.0',
  MAX_CODE_LENGTH: 10000,
  HISTORY_LIMIT: 10,
};

export const STORAGE_KEYS = {
  LAST_CODE: 'lastCode',
  LAST_LANGUAGE: 'lastLanguage',
  THEME: 'theme',
  PREFERENCES: 'preferences',
};

export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
};

export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536,
};
