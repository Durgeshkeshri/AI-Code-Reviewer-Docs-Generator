import React, { useState } from 'react';
import CodeInput from '../components/CodeInput';
import AnalysisResult from '../components/AnalysisResult';
import DocumentationView from '../components/DocumentationView';
import Loading from '../components/Loading';
import ErrorMessage, { Toast } from '../components/ErrorMessage';
import { 
  analyzeCode, 
  generateDocumentation, 
  explainCode 
} from '../services/api';
import { 
  SUCCESS_MESSAGES, 
  ERROR_MESSAGES, 
  LOADING_MESSAGES 
} from '../utils/constants';

const Home = () => {
  const [result, setResult] = useState(null);
  const [resultType, setResultType] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);
  const [loadingMessage, setLoadingMessage] = useState('');

  const handleAnalyze = async (code, language) => {
    try {
      setLoading(true);
      setError(null);
      setResult(null);
      setLoadingMessage(LOADING_MESSAGES.ANALYZING);

      const data = await analyzeCode(code, language);
      
      setResult(data);
      setResultType('analysis');
      setToast({
        message: SUCCESS_MESSAGES.ANALYSIS_COMPLETE,
        type: 'success',
      });
    } catch (err) {
      setError(err.message || ERROR_MESSAGES.UNKNOWN_ERROR);
      scrollToTop();
    } finally {
      setLoading(false);
      setLoadingMessage('');
    }
  };

  const handleGenerateDocs = async (code, language, docType) => {
    try {
      setLoading(true);
      setError(null);
      setResult(null);
      setLoadingMessage(LOADING_MESSAGES.GENERATING_DOCS);

      const data = await generateDocumentation(code, language, docType);
      
      setResult(data);
      setResultType('documentation');
      setToast({
        message: SUCCESS_MESSAGES.DOCS_GENERATED,
        type: 'success',
      });
    } catch (err) {
      setError(err.message || ERROR_MESSAGES.UNKNOWN_ERROR);
      scrollToTop();
    } finally {
      setLoading(false);
      setLoadingMessage('');
    }
  };

  const handleExplain = async (code, language) => {
    try {
      setLoading(true);
      setError(null);
      setResult(null);
      setLoadingMessage(LOADING_MESSAGES.EXPLAINING);

      const data = await explainCode(code, language);
      
      setResult(data);
      setResultType('explanation');
      setToast({
        message: SUCCESS_MESSAGES.EXPLANATION_READY,
        type: 'success',
      });
    } catch (err) {
      setError(err.message || ERROR_MESSAGES.UNKNOWN_ERROR);
      scrollToTop();
    } finally {
      setLoading(false);
      setLoadingMessage('');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToResult = () => {
    setTimeout(() => {
      const resultElement = document.getElementById('result-section');
      if (resultElement) {
        resultElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  React.useEffect(() => {
    if (result) {
      scrollToResult();
    }
  }, [result]);

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-950 via-slate-900 to-slate-950">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center justify-center p-2 bg-primary-500/10 border border-primary-500/30 rounded-full mb-4">
            <span className="text-primary-400 text-sm font-medium px-4 py-1">
              ✨ Powered by Google Gemini AI
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold bg-linear-to-r from-white via-slate-200 to-slate-400 mb-4">
            AI Code Reviewer
          </h1>
          
          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-6">
            Analyze your code for bugs, security issues, and performance problems.
            Generate documentation and get plain English explanations instantly.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-lg p-4">
              <div className="text-2xl mb-2">🔍</div>
              <h3 className="font-semibold text-white mb-1">Code Analysis</h3>
              <p className="text-sm text-slate-400">
                Detect bugs, security flaws, and performance issues
              </p>
            </div>
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-lg p-4">
              <div className="text-2xl mb-2">📚</div>
              <h3 className="font-semibold text-white mb-1">Documentation</h3>
              <p className="text-sm text-slate-400">
                Generate README files and inline comments
              </p>
            </div>
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-lg p-4">
              <div className="text-2xl mb-2">💡</div>
              <h3 className="font-semibold text-white mb-1">Explanations</h3>
              <p className="text-sm text-slate-400">
                Understand complex code in simple English
              </p>
            </div>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-6">
            <ErrorMessage 
              message={error} 
              type="error" 
              onClose={() => setError(null)}
              autoClose={false}
            />
          </div>
        )}

        {/* Loading Overlay */}
        {loading && (
          <Loading message={loadingMessage} fullScreen={true} />
        )}

        {/* Code Input Section */}
        <div className="mb-8">
          <CodeInput
            onAnalyze={handleAnalyze}
            onGenerateDocs={handleGenerateDocs}
            onExplain={handleExplain}
            loading={loading}
          />
        </div>

        {/* Results Section */}
        {result && !loading && (
          <div id="result-section" className="animate-fade-in">
            {resultType === 'analysis' && <AnalysisResult result={result} />}
            {resultType === 'documentation' && <DocumentationView result={result} />}
            {resultType === 'explanation' && (
              <div className="space-y-6">
                {/* Explanation Header */}
                <div className="bg-linear-to-r from-slate-800 to-slate-900 border border-slate-700 rounded-xl p-6 shadow-xl">
                  <h2 className="text-2xl font-bold text-white mb-2 flex items-center space-x-2">
                    <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    <span>Code Explanation</span>
                  </h2>
                  <p className="text-slate-400">Understanding your code in plain English</p>
                </div>

                {/* Main Purpose */}
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-3 flex items-center space-x-2">
                    <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span>Main Purpose</span>
                  </h3>
                  <p className="text-slate-300 text-lg leading-relaxed">
                    {result.mainPurpose}
                  </p>
                </div>

                {/* Detailed Explanation */}
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
                    <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Detailed Explanation</span>
                  </h3>
                  <div className="prose prose-invert prose-slate max-w-none">
                    <p className="text-slate-300 leading-relaxed whitespace-pre-line">
                      {result.explanation}
                    </p>
                  </div>
                </div>

                {/* Key Points */}
                {result.keyPoints && result.keyPoints.length > 0 && (
                  <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
                      <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                      </svg>
                      <span>Key Points</span>
                    </h3>
                    <ul className="space-y-3">
                      {result.keyPoints.map((point, index) => (
                        <li key={index} className="flex items-start space-x-3 p-3 bg-slate-900/50 rounded-lg border border-slate-700">
                          <span className="text-primary-400 font-bold">{index + 1}.</span>
                          <span className="text-slate-300 flex-1">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Technical Concepts */}
                {result.technicalConcepts && result.technicalConcepts.length > 0 && (
                  <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
                      <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                      </svg>
                      <span>Technical Concepts Used</span>
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {result.technicalConcepts.map((concept, index) => (
                        <span 
                          key={index}
                          className="px-4 py-2 bg-purple-500/10 border border-purple-500/30 text-purple-300 rounded-lg text-sm font-medium"
                        >
                          {concept}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Complexity Badge */}
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">Complexity Level</h3>
                      <p className="text-slate-400 text-sm">How difficult is this code to understand?</p>
                    </div>
                    <span className={`px-6 py-3 rounded-lg font-bold text-lg ${
                      result.complexity === 'simple' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                      result.complexity === 'moderate' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                      'bg-red-500/20 text-red-400 border border-red-500/30'
                    }`}>
                      {result.complexity?.charAt(0).toUpperCase() + result.complexity?.slice(1)}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Toast Notifications */}
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
            duration={3000}
          />
        )}
      </div>
    </div>
  );
};

export default Home;