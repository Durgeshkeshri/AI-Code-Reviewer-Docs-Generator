import React, { useState, useEffect } from 'react';
import { SUPPORTED_LANGUAGES, SAMPLE_CODE, APP_CONFIG } from '../utils/constants';
import { InlineLoading } from './Loading';

const CodeInput = ({ onAnalyze, onGenerateDocs, onExplain, loading }) => {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [docType, setDocType] = useState('readme');
  const [activeTab, setActiveTab] = useState('analyze');
  const [charCount, setCharCount] = useState(0);
  const [lineCount, setLineCount] = useState(0);
  const [showSamples, setShowSamples] = useState(false);

  useEffect(() => {
    setCharCount(code.length);
    setLineCount(code.split('\n').length);
  }, [code]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!code.trim()) {
      return;
    }

    if (code.length > APP_CONFIG.MAX_CODE_LENGTH) {
      alert(`Code is too long. Maximum ${APP_CONFIG.MAX_CODE_LENGTH} characters allowed.`);
      return;
    }

    switch (activeTab) {
      case 'analyze':
        onAnalyze(code, language);
        break;
      case 'docs':
        onGenerateDocs(code, language, docType);
        break;
      case 'explain':
        onExplain(code, language);
        break;
      default:
        break;
    }
  };

  const handleClear = () => {
    setCode('');
    setCharCount(0);
    setLineCount(0);
  };

  const handleLoadSample = (lang) => {
    setCode(SAMPLE_CODE[lang] || '');
    setLanguage(lang);
    setShowSamples(false);
  };

  const isMaxLength = charCount >= APP_CONFIG.MAX_CODE_LENGTH;

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl shadow-xl overflow-hidden">
      {/* Tabs */}
      <div className="bg-slate-900/50 border-b border-slate-700 px-6 py-3">
        <div className="flex items-center space-x-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('analyze')}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
              activeTab === 'analyze'
                ? 'bg-primary-600 text-white shadow-glow'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <span className="flex items-center space-x-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              <span>Analyze Code</span>
            </span>
          </button>

          <button
            onClick={() => setActiveTab('docs')}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
              activeTab === 'docs'
                ? 'bg-primary-600 text-white shadow-glow'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <span className="flex items-center space-x-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Generate Docs</span>
            </span>
          </button>

          <button
            onClick={() => setActiveTab('explain')}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
              activeTab === 'explain'
                ? 'bg-primary-600 text-white shadow-glow'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <span className="flex items-center space-x-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Explain Code</span>
            </span>
          </button>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-6">
        {/* Language and Doc Type Selection */}
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          {/* Language Selector */}
          <div className="flex-1">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Programming Language
            </label>
            <div className="relative">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent appearance-none cursor-pointer transition-all"
                disabled={loading}
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.value} value={lang.value}>
                    {lang.icon} {lang.label}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Documentation Type (only for docs tab) */}
          {activeTab === 'docs' && (
            <div className="flex-1">
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Documentation Type
              </label>
              <div className="relative">
                <select
                  value={docType}
                  onChange={(e) => setDocType(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent appearance-none cursor-pointer transition-all"
                  disabled={loading}
                >
                  <option value="readme">📄 README.md</option>
                  <option value="inline">💬 Inline Comments</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Code Textarea */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-slate-300">
              Your Code
            </label>
            <button
              type="button"
              onClick={() => setShowSamples(!showSamples)}
              className="text-xs text-primary-400 hover:text-primary-300 transition-colors"
            >
              {showSamples ? 'Hide' : 'Load'} Sample Code
            </button>
          </div>

          {/* Sample Code Buttons */}
          {showSamples && (
            <div className="mb-3 flex flex-wrap gap-2 p-3 bg-slate-900 rounded-lg border border-slate-700">
              {SUPPORTED_LANGUAGES.map((lang) => (
                <button
                  key={lang.value}
                  type="button"
                  onClick={() => handleLoadSample(lang.value)}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-md text-sm transition-colors"
                >
                  {lang.icon} {lang.label}
                </button>
              ))}
            </div>
          )}

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={`Paste your ${language} code here...`}
            className={`w-full h-64 px-4 py-3 bg-slate-900 border ${
              isMaxLength ? 'border-red-500' : 'border-slate-700'
            } rounded-lg text-slate-200 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none transition-all placeholder-slate-500`}
            disabled={loading}
          />

          {/* Character and Line Count */}
          <div className="flex items-center justify-between mt-2 text-xs">
            <div className="flex items-center space-x-4 text-slate-400">
              <span>Lines: {lineCount}</span>
              <span className={isMaxLength ? 'text-red-400' : ''}>
                Characters: {charCount.toLocaleString()} / {APP_CONFIG.MAX_CODE_LENGTH.toLocaleString()}
              </span>
            </div>
            {code && (
              <button
                type="button"
                onClick={handleClear}
                className="text-slate-400 hover:text-red-400 transition-colors"
                disabled={loading}
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            disabled={!code.trim() || loading || isMaxLength}
            className={`flex-1 px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
              !code.trim() || loading || isMaxLength
                ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                : 'bg-linear-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white shadow-lg hover:shadow-glow'
            }`}
          >
            {loading ? (
              <>
                <InlineLoading size="small" />
                <span>Processing...</span>
              </>
            ) : (
              <>
                {activeTab === 'analyze' && (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                    <span>Analyze Code</span>
                  </>
                )}
                {activeTab === 'docs' && (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span>Generate Documentation</span>
                  </>
                )}
                {activeTab === 'explain' && (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Explain Code</span>
                  </>
                )}
              </>
            )}
          </button>
        </div>

        {/* Info Banner */}
        {activeTab === 'analyze' && (
          <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <div className="flex items-start space-x-2">
              <svg className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm text-blue-300">
                AI will analyze your code for bugs, security issues, performance problems, and style violations.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'docs' && (
          <div className="mt-4 p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
            <div className="flex items-start space-x-2">
              <svg className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm text-purple-300">
                Generate professional {docType === 'readme' ? 'README.md documentation' : 'inline code comments'} automatically.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'explain' && (
          <div className="mt-4 p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
            <div className="flex items-start space-x-2">
              <svg className="w-5 h-5 text-green-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm text-green-300">
                Get a plain English explanation of what your code does, perfect for learning and understanding.
              </p>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default CodeInput;