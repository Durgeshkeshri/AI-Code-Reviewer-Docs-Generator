/**
 * AI Prompts for Code Analysis
 * Structured prompts for different analysis types
 */

const prompts = {
  /**
   * Code Analysis Prompt
   * Analyzes code for bugs, security, performance, and style issues
   */
  analyze: (code, language) => `
You are an expert code reviewer. Analyze the following ${language} code thoroughly and provide a detailed analysis.

CODE:
\`\`\`${language}
${code}
\`\`\`

Provide your analysis in the following JSON format (respond ONLY with valid JSON, no markdown blocks):
{
  "issues": [
    {
      "type": "bug|security|performance|style|best_practice",
      "severity": "high|medium|low",
      "line": <line_number>,
      "title": "Brief title of the issue",
      "message": "Detailed description of the issue",
      "suggestion": "How to fix this issue"
    }
  ],
  "qualityScore": <number between 0-100>,
  "summary": "Overall assessment of the code quality and main concerns"
}

ANALYSIS FOCUS:
1. **Bugs & Logic Errors**: Incorrect logic, potential runtime errors, edge cases not handled
2. **Security Vulnerabilities**: SQL injection, XSS, insecure data handling, hardcoded secrets
3. **Performance Issues**: Inefficient algorithms, unnecessary computations, memory leaks
4. **Code Style**: Naming conventions, formatting, readability issues
5. **Best Practices**: Language-specific patterns, anti-patterns, code smells

Be thorough, constructive, and specific. Provide line numbers when possible.
`,

  /**
   * README Documentation Prompt
   * Generates comprehensive README.md file
   */
  generateReadme: (code, language) => `
Generate a professional README.md file for the following ${language} code:

CODE:
\`\`\`${language}
${code}
\`\`\`

Create a comprehensive README.md with these sections:

# Project Title
Clear, descriptive title based on the code's purpose

## 📋 Description
Brief overview of what this code does (2-3 sentences)

## ✨ Features
- Key features and capabilities
- What problems it solves

## 🚀 Usage
Clear usage examples with code snippets:
- How to use main functions/classes
- Input parameters and expected outputs
- Common use cases

## 📦 Installation
- Dependencies required
- Installation steps
- Setup instructions

## 📖 API/Functions Documentation
Document each major function or class:
- Purpose and description
- Parameters and their types
- Return values and types
- Example usage

## 💡 Examples
2-3 practical examples showing real-world usage

## 🤝 Contributing
Brief contribution guidelines

## 📄 License
Suggest appropriate license

Format as proper Markdown with headers, code blocks, and emojis for visual appeal.
Return ONLY the markdown content, no additional explanation.
`,

  /**
   * Inline Comments Prompt
   * Adds detailed inline comments to code
   */
  generateInlineComments: (code, language) => `
Add detailed inline comments to the following ${language} code:

CODE:
\`\`\`${language}
${code}
\`\`\`

REQUIREMENTS:
1. Add comments explaining what each section/block does
2. Document complex logic and algorithms
3. Explain function parameters and return values
4. Highlight edge cases and important considerations
5. Use appropriate comment style for ${language}:
   - JavaScript: // single line, /* */ multi-line
   - Python: # single line, """ """ docstrings
   - Java: // single line, /** */ Javadoc

Return ONLY the commented code, no additional explanation or markdown blocks.
Make comments clear, concise, and helpful for developers.
`,

  /**
   * Code Explanation Prompt
   * Explains code in plain English
   */
  explain: (code, language) => `
Explain the following ${language} code in simple, plain English:

CODE:
\`\`\`${language}
${code}
\`\`\`

Provide your explanation in the following JSON format (respond ONLY with valid JSON):
{
  "explanation": "Detailed plain English explanation of what the code does, step by step. Make it understandable for someone learning programming.",
  "keyPoints": [
    "First key concept or important point",
    "Second key concept or important point",
    "Third key concept or important point"
  ],
  "complexity": "simple|moderate|complex",
  "mainPurpose": "One sentence describing the primary purpose",
  "technicalConcepts": [
    "List important technical concepts used (e.g., 'recursion', 'async/await')"
  ]
}

EXPLANATION STYLE:
- Clear and accessible to beginners
- Step-by-step, following the code's flow
- Avoid jargon when possible, or explain technical terms
- Include analogies if helpful
- Explain WHY the code does things, not just WHAT it does
`,

  /**
   * Bug Detection Focused Prompt
   * Focuses specifically on finding bugs
   */
  detectBugs: (code, language) => `
Perform thorough bug detection on this ${language} code:

CODE:
\`\`\`${language}
${code}
\`\`\`

Focus on finding:
1. Logic errors and incorrect implementations
2. Off-by-one errors
3. Null/undefined reference errors
4. Type mismatches
5. Infinite loops or recursion issues
6. Race conditions (for async code)
7. Memory leaks
8. Unhandled edge cases

Return JSON format:
{
  "bugs": [
    {
      "severity": "critical|high|medium|low",
      "line": <line_number>,
      "type": "logic|runtime|memory|async|edge-case",
      "description": "What the bug is",
      "impact": "What could go wrong",
      "fix": "How to fix it"
    }
  ],
  "riskLevel": "critical|high|medium|low",
  "summary": "Overall bug assessment"
}
`,

  /**
   * Security Audit Prompt
   * Focuses on security vulnerabilities
   */
  auditSecurity: (code, language) => `
Perform a security audit on this ${language} code:

CODE:
\`\`\`${language}
${code}
\`\`\`

Check for:
1. SQL Injection vulnerabilities
2. Cross-Site Scripting (XSS)
3. Insecure data handling
4. Hardcoded credentials or API keys
5. Insufficient input validation
6. Insecure cryptography
7. Path traversal vulnerabilities
8. Command injection

Return JSON format:
{
  "vulnerabilities": [
    {
      "severity": "critical|high|medium|low",
      "type": "sql-injection|xss|credential-exposure|injection|validation",
      "line": <line_number>,
      "description": "Vulnerability details",
      "exploit": "How it could be exploited",
      "remediation": "How to fix it"
    }
  ],
  "securityScore": <0-100>,
  "overallRisk": "critical|high|medium|low"
}
`,
};

module.exports = prompts;