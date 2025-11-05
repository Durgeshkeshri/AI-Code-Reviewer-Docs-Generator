# 🤖 AI-Code-Reviewer-Docs-Generator

> **Intelligent code analysis, documentation generation, and code explanation powered by Google Gemini AI**

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![Docker](https://img.shields.io/badge/Docker-Ready-blue.svg)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---


## 🎯 Overview

**AI Code Reviewer** is a full-stack web application that leverages Google's Gemini 2.5 Flash AI model to provide comprehensive code analysis, automatic documentation generation, and plain English code explanations. Built with modern web technologies, it offers developers an intelligent assistant for improving code quality and understanding complex codebases.

### Key Capabilities

- **🔍 Code Analysis**: Detects bugs, security vulnerabilities, performance issues, and style violations
- **📚 Documentation Generation**: Auto-generates README.md files or inline code comments
- **💡 Code Explanation**: Provides step-by-step plain English explanations of complex code
- **📊 Session History**: Tracks your last 10 code analyses with quality scores
- **⚡ Real-time Processing**: Fast AI-powered analysis using Gemini 2.5 Flash

---

## ✨ Features

### Code Analysis
- **Bug Detection**: Identifies logic errors, runtime issues, and edge cases
- **Security Audit**: Detects SQL injection, XSS, credential exposure, and other vulnerabilities
- **Performance Review**: Highlights inefficient algorithms and memory leaks
- **Style Check**: Ensures code follows best practices and naming conventions
- **Quality Scoring**: Provides a 0-100 quality score with detailed metrics

### Documentation Generation
- **README.md**: Comprehensive project documentation with features, usage, and API docs
- **Inline Comments**: Detailed code comments explaining complex logic and functions
- **Multi-language Support**: JavaScript, Python, and Java

### Code Explanation
- **Plain English**: Step-by-step explanations accessible to beginners
- **Key Concepts**: Highlights important programming concepts used
- **Complexity Analysis**: Assesses code difficulty (Simple/Moderate/Complex)
- **Technical Breakdown**: Lists technical concepts and patterns

### Session Management
- **History Tracking**: Stores last 10 analyses with metadata
- **Redis-backed Sessions**: Persistent sessions with fallback to in-memory storage
- **Quick Access**: Filter and sort history by language, date, or quality score

---

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js 4.18
- **AI Engine**: Google Gemini 2.5 Flash API (@google/generative-ai)
- **Session Store**: Redis 7 with connect-redis
- **Rate Limiting**: express-rate-limit with Redis store
- **Security**: Helmet.js, CORS
- **Logging**: Morgan, custom logger utility

### Frontend
- **Framework**: React 18
- **Styling**: Tailwind CSS 3
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Code Highlighting**: Prism.js
- **Icons**: React Icons

### DevOps
- **Containerization**: Docker & Docker Compose
- **Database**: Redis (session storage)
- **Environment**: dotenv for configuration

---

## 📁 Project Structure

```
ai-code-reviewer/
│
├── backend/                          # Backend API Server
│   ├── src/
│   │   ├── config/                   # Configuration files
│   │   │   ├── index.js              # Central config with validation
│   │   │   └── redis.js              # Redis client setup
│   │   │
│   │   ├── middleware/               # Express middleware
│   │   │   ├── errorHandler.js       # Global error handling
│   │   │   ├── rateLimiter.js        # Rate limiting (10 req/min)
│   │   │   └── validator.js          # Request validation
│   │   │
│   │   ├── routes/                   # API route handlers
│   │   │   ├── code.routes.js        # Code analysis endpoints
│   │   │   └── health.routes.js      # Health check endpoints
│   │   │
│   │   ├── services/                 # Business logic
│   │   │   ├── gemini.service.js     # Gemini AI integration
│   │   │   └── analyzer.service.js   # Code analysis logic
│   │   │
│   │   ├── utils/                    # Utility functions
│   │   │   ├── logger.js             # Colored console logger
│   │   │   └── prompts.js            # AI prompt templates
│   │   │
│   │   ├── app.js                    # Express app configuration
│   │   └── server.js                 # Server entry point
│   │
│   ├── .env                          # Environment variables
│   ├── Dockerfile                    # Backend Docker image
│   └── package.json                  # Dependencies
│
├── frontend/                         # React Frontend
│   ├── public/
│   │   └── index.html                # HTML template
│   │
│   ├── src/
│   │   ├── components/               # React components
│   │   │   ├── CodeInput.jsx         # Code input with tabs
│   │   │   ├── AnalysisResult.jsx    # Analysis display
│   │   │   ├── DocumentationView.jsx # Docs viewer
│   │   │   ├── HistoryList.jsx       # History sidebar
│   │   │   ├── Header.jsx            # Navigation header
│   │   │   ├── Loading.jsx           # Loading states
│   │   │   └── ErrorMessage.jsx      # Error handling
│   │   │
│   │   ├── pages/                    # Page components
│   │   │   ├── Home.jsx              # Main analysis page
│   │   │   └── History.jsx           # History page
│   │   │
│   │   ├── services/
│   │   │   └── api.js                # Axios API client
│   │   │
│   │   ├── utils/
│   │   │   └── constants.js          # App constants
│   │   │
│   │   ├── App.jsx                   # Root component
│   │   ├── index.jsx                 # React entry
│   │   └── index.css                 # Global styles
│   │
│   ├── .env                          # Frontend env vars
│   ├── Dockerfile                    # Frontend Docker image
│   ├── package.json                  # Dependencies
│   ├── postcss.config.js             # PostCSS config
│   └── tailwind.config.js            # Tailwind config
│
├── docker-compose.yml                # Multi-container setup
├── .env                              # Root environment variables
├── .gitignore                        # Git ignore rules
└── README.md                         # This file
```

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Docker** (20.10+) and **Docker Compose** (v2.0+)
- **Node.js** (18+) and **npm** (9+) - if running locally
- **Redis** (7+) - if running locally
- **Google Gemini API Key** - [Get it here](https://makersuite.google.com/app/apikey)

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Durgeshkeshri/AI-Code-Reviewer-Docs-Generator.git
cd AI-Code-Reviewer-Docs-Generator
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit the `.env` file with your settings:

```env
# Server Configuration
PORT=5000
NODE_ENV=production

# Google Gemini AI
GEMINI_API_KEY=Gemini-API-Key
GEMINI_MODEL=gemini-2.5-flash

# Redis Configuration
REDIS_HOST=redis
REDIS_PORT=6379
REDIS_PASSWORD=
REDIS_DB=0

# Security
CORS_ORIGIN=http://localhost:3000
SESSION_SECRET= 32-Chars-Secret-Code/String

# Rate Limiting
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX_REQUESTS=10

# Frontend
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_NAME=AI Code Reviewer
REACT_APP_VERSION=1.0.0
```

⚠️ **Important**: Replace `Gemini-API-Key` with your actual Gemini API key.

---

## 🐳 Running with Docker

### Quick Start (Recommended)

The easiest way to run the application is using Docker Compose:

```bash
# Build and start all services
docker-compose up --build

# Or run in detached mode
docker-compose up -d --build
```

### Docker Commands Reference

#### Start Services
```bash
# Start all containers
docker-compose up

# Start in background
docker-compose up -d

# Start with build
docker-compose up --build
```

#### Stop Services
```bash
# Stop all containers
docker-compose down

# Stop and remove volumes
docker-compose down -v

# Stop and remove everything (including images)
docker-compose down --rmi all -v
```

#### View Logs
```bash
# View all logs
docker-compose logs

# Follow logs in real-time
docker-compose logs -f

# View specific service logs
docker-compose logs backend
docker-compose logs frontend
docker-compose logs redis
```

#### Container Management
```bash
# List running containers
docker-compose ps

# Restart a service
docker-compose restart backend

# Rebuild a specific service
docker-compose build backend

# Execute command in container
docker-compose exec backend sh
docker-compose exec redis redis-cli
```

#### Health Checks
```bash
# Check container health
docker-compose ps

# Test Redis connection
docker-compose exec redis redis-cli ping

# Test backend API
curl http://localhost:5000/api/health
```

### Service URLs

Once running, access the application at:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/api/health
- **Redis**: localhost:6379

---

## 💻 Running Locally (Without Docker)

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your configuration
nano .env

# Start Redis (required)
redis-server

# Start development server
npm run dev

# Or production mode
npm start
```

Backend will run on `http://localhost:5000`

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start development server
npm start

# Or build for production
npm run build
```

Frontend will run on `http://localhost:3000`

---

## 📡 API Endpoints

### Code Analysis

#### Analyze Code
```http
POST /api/analyze
Content-Type: application/json

{
  "code": "function example() { return 'Hello'; }",
  "language": "javascript"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "issues": [...],
    "qualityScore": 85,
    "summary": "Code quality assessment...",
    "recommendations": [...],
    "metadata": {
      "language": "javascript",
      "lines": 10,
      "complexity": {...}
    }
  }
}
```

#### Generate Documentation
```http
POST /api/generate-docs
Content-Type: application/json

{
  "code": "def hello(): return 'world'",
  "language": "python",
  "docType": "readme"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "documentation": "# Project Title\n\n...",
    "docType": "readme",
    "language": "python"
  }
}
```

#### Explain Code
```http
POST /api/explain
Content-Type: application/json

{
  "code": "const arr = [1,2,3].map(x => x * 2);",
  "language": "javascript"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "explanation": "This code creates an array...",
    "keyPoints": [...],
    "complexity": "simple",
    "mainPurpose": "Array transformation",
    "technicalConcepts": ["map", "arrow functions"]
  }
}
```

### History Management

#### Get Analysis History
```http
GET /api/history
```

**Response:**
```json
{
  "success": true,
  "data": {
    "analyses": [...],
    "total": 5,
    "limit": 10
  }
}
```

#### Clear History
```http
DELETE /api/history
```

### System Health

#### Health Check
```http
GET /api/health
```

**Response:**
```json
{
  "success": true,
  "data": {
    "status": "OK",
    "uptime": 3600,
    "services": {
      "api": "operational",
      "gemini": "operational",
      "redis": "operational"
    }
  }
}
```

#### Get Supported Languages
```http
GET /api/languages
```

**Response:**
```json
{
  "success": true,
  "data": {
    "languages": ["javascript", "python", "java"],
    "total": 3
  }
}
```

---

## 🗣️ Supported Languages

Currently, the AI Code Reviewer supports:

| Language | File Extension | Icon |
|----------|----------------|------|
| **JavaScript** | `.js` | 🟨 |
| **Python** | `.py` | 🐍 |
| **Java** | `.java` | ☕ |

---

## 🏗️ Architecture

### System Design

```
┌─────────────────┐
│   React SPA     │  ← User Interface (Port 3000)
│   (Frontend)    │
└────────┬────────┘
         │ HTTP/REST
         │
┌────────▼────────┐
│  Express API    │  ← Backend Server (Port 5000)
│   (Backend)     │
└────┬───────┬────┘
     │       │
     │       └──────────┐
     │                  │
┌────▼────┐      ┌──────▼──────┐
│ Gemini  │      │    Redis    │
│   AI    │      │   Session   │
└─────────┘      └─────────────┘
```

### Request Flow

1. **User Input**: User submits code via React UI
2. **API Request**: Axios sends POST request to backend
3. **Validation**: Middleware validates input and applies rate limiting
4. **Session Check**: Redis retrieves/creates session
5. **AI Processing**: Gemini AI analyzes code
6. **Response**: Formatted results sent to frontend
7. **History Update**: Analysis saved to session history
8. **UI Update**: React displays results

### Key Design Patterns

- **MVC Pattern**: Separation of concerns in backend
- **Component-Based**: Modular React components
- **Service Layer**: Business logic isolation
- **Middleware Chain**: Request processing pipeline
- **Error Boundaries**: Graceful error handling
- **Session Management**: Redis-backed with fallback

---

## 📊 Statistics

- **Lines of Code**: ~5,000+
- **Response Time**: < 5 seconds average
- **Supported Languages**: 3 (JavaScript, Python, Java)
- **API Endpoints**: 8
- **Docker Containers**: 3 (Frontend, Backend, Redis)

---

<div align="center">

**Made with ❤️ AI Code Reviewer**

</div>