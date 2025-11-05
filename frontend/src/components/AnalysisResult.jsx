import React, { useState } from 'react';
import { 
  QUALITY_RANGES, 
  COMPLEXITY_LEVELS, 
  SEVERITY_CONFIG, 
  ISSUE_TYPES 
} from '../utils/constants';

const AnalysisResult = ({ result }) => {
  const [expandedIssues, setExpandedIssues] = useState({});
  const [copiedSection, setCopiedSection] = useState(null);

  if (!result) return null;

  const toggleIssue = (index) => {
    setExpandedIssues(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const copyToClipboard = (text, section) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedSection(section);
      setTimeout(() => setCopiedSection(null), 2000);
    });
  };

  // Render markdown-style text with formatting
  const renderFormattedText = (text) => {
    if (!text) return null;
    
    // Split by lines
    const lines = text.split('\n');
    
    return lines.map((line, index) => {
      // Bold text: **text**
      if (line.includes('**')) {
        const parts = line.split('**');
        return (
          <p key={index} className="text-slate-300 leading-relaxed mb-2">
            {parts.map((part, i) => 
              i % 2 === 0 ? (
                <span key={i}>{part}</span>
              ) : (
                <strong key={i} className="font-semibold text-white">{part}</strong>
              )
            )}
          </p>
        );
      }
      
      // Inline code: `code`
      if (line.includes('`')) {
        const parts = line.split('`');
        return (
          <p key={index} className="text-slate-300 leading-relaxed mb-2">
            {parts.map((part, i) => 
              i % 2 === 0 ? (
                <span key={i}>{part}</span>
              ) : (
                <code key={i} className="bg-slate-800 text-primary-400 px-2 py-0.5 rounded text-sm font-mono">
                  {part}
                </code>
              )
            )}
          </p>
        );
      }
      
      // Bullet points
      if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        return (
          <li key={index} className="text-slate-300 ml-6 my-1 list-disc">
            {line.trim().substring(2)}
          </li>
        );
      }
      
      // Regular line
      if (line.trim()) {
        return (
          <p key={index} className="text-slate-300 leading-relaxed mb-2">
            {line}
          </p>
        );
      }
      
      return <div key={index} className="h-2"></div>;
    });
  };

  const getQualityConfig = (score) => {
    if (score >= QUALITY_RANGES.excellent.min) return QUALITY_RANGES.excellent;
    if (score >= QUALITY_RANGES.good.min) return QUALITY_RANGES.good;
    if (score >= QUALITY_RANGES.fair.min) return QUALITY_RANGES.fair;
    return QUALITY_RANGES.poor;
  };

  const qualityConfig = getQualityConfig(result.qualityScore || 0);
  const complexityConfig = COMPLEXITY_LEVELS[result.metadata?.complexity?.level || 'simple'];

  // Group issues by severity
  const issuesBySeverity = {
    high: result.issues?.filter(i => i.severity === 'high') || [],
    medium: result.issues?.filter(i => i.severity === 'medium') || [],
    low: result.issues?.filter(i => i.severity === 'low') || []
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-linear-to-r from-slate-800 to-slate-900 border border-slate-700 rounded-xl p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white">Analysis Results</h2>
          <button
            onClick={() => copyToClipboard(JSON.stringify(result, null, 2), 'full')}
            className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg transition-colors text-sm flex items-center space-x-2"
          >
            {copiedSection === 'full' ? (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Copied!</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Export</span>
              </>
            )}
          </button>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Quality Score */}
          <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-400">Quality Score</span>
              <span className={`text-2xl font-bold ${qualityConfig.textColor}`}>
                {result.qualityScore || 0}
              </span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2 mb-2">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${qualityConfig.bgColor}`}
                style={{ width: `${result.qualityScore || 0}%` }}
              ></div>
            </div>
            <span className={`text-xs ${qualityConfig.textColor}`}>
              {qualityConfig.label} - {qualityConfig.description}
            </span>
          </div>

          {/* Complexity */}
          <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-400">Complexity</span>
              <span className={`text-lg font-semibold ${complexityConfig.color}`}>
                {complexityConfig.label}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-2">
              {complexityConfig.description}
            </p>
            {result.metadata?.complexity?.metrics && (
              <div className="mt-3 space-y-1 text-xs text-slate-500">
                <div className="flex justify-between">
                  <span>Lines:</span>
                  <span>{result.metadata.complexity.metrics.lines}</span>
                </div>
                <div className="flex justify-between">
                  <span>Functions:</span>
                  <span>{result.metadata.complexity.metrics.functions}</span>
                </div>
              </div>
            )}
          </div>

          {/* Issues Count */}
          <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-400">Total Issues</span>
              <span className="text-2xl font-bold text-white">
                {result.metadata?.totalIssues || 0}
              </span>
            </div>
            <div className="space-y-2 mt-3">
              {issuesBySeverity.high.length > 0 && (
                <div className="flex items-center justify-between text-xs">
                  <span className="text-red-400">🔴 High</span>
                  <span className="text-red-400 font-semibold">{issuesBySeverity.high.length}</span>
                </div>
              )}
              {issuesBySeverity.medium.length > 0 && (
                <div className="flex items-center justify-between text-xs">
                  <span className="text-yellow-400">🟡 Medium</span>
                  <span className="text-yellow-400 font-semibold">{issuesBySeverity.medium.length}</span>
                </div>
              )}
              {issuesBySeverity.low.length > 0 && (
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">⚪ Low</span>
                  <span className="text-slate-400 font-semibold">{issuesBySeverity.low.length}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Summary - with markdown formatting */}
      {result.summary && (
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-3 flex items-center space-x-2">
            <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Summary</span>
          </h3>
          <div className="prose prose-invert prose-slate max-w-none">
            {renderFormattedText(result.summary)}
          </div>
        </div>
      )}

      {/* Recommendations */}
      {result.recommendations && result.recommendations.length > 0 && (
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
            <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Recommendations</span>
          </h3>
          <div className="space-y-2">
            {result.recommendations.map((rec, index) => (
              <div
                key={index}
                className="flex items-start space-x-3 p-3 bg-slate-900/50 rounded-lg border border-slate-700"
              >
                <span className="text-lg">{rec.charAt(0)}</span>
                <p className="text-slate-300 text-sm flex-1">{rec.substring(2)}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Issues List */}
      {result.issues && result.issues.length > 0 && (
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
            <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>Detected Issues ({result.issues.length})</span>
          </h3>

          <div className="space-y-3">
            {result.issues.map((issue, index) => {
              const severityConfig = SEVERITY_CONFIG[issue.severity] || SEVERITY_CONFIG.low;
              const issueTypeConfig = ISSUE_TYPES[issue.type] || ISSUE_TYPES.bug;
              const isExpanded = expandedIssues[index];

              return (
                <div
                  key={index}
                  className={`${severityConfig.bgColor} border ${severityConfig.borderColor} rounded-lg overflow-hidden transition-all duration-200`}
                >
                  <div
                    onClick={() => toggleIssue(index)}
                    className="p-4 cursor-pointer hover:bg-slate-900/30 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className={`text-xs font-semibold px-2 py-1 rounded ${severityConfig.bgColor} ${severityConfig.textColor} border ${severityConfig.borderColor}`}>
                            {severityConfig.icon} {issue.severity.toUpperCase()}
                          </span>
                          <span className={`text-xs font-medium px-2 py-1 rounded bg-slate-900/50 ${issueTypeConfig.color}`}>
                            {issueTypeConfig.icon} {issueTypeConfig.label}
                          </span>
                          {issue.line && (
                            <span className="text-xs text-slate-500">
                              Line {issue.line}
                            </span>
                          )}
                        </div>
                        <h4 className={`font-semibold ${severityConfig.textColor} mb-1`}>
                          {issue.title}
                        </h4>
                        <div className="prose prose-invert prose-slate max-w-none text-sm">
                          {renderFormattedText(issue.message)}
                        </div>
                      </div>
                      <svg
                        className={`w-5 h-5 ${severityConfig.textColor} transition-transform duration-200 shrink-0 ml-2 ${
                          isExpanded ? 'transform rotate-180' : ''
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>

                  {isExpanded && issue.suggestion && (
                    <div className="px-4 pb-4 border-t border-slate-700/50">
                      <div className="pt-3">
                        <div className="flex items-center space-x-2 mb-2">
                          <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span className="text-sm font-semibold text-green-400">Suggested Fix:</span>
                        </div>
                        <div className="prose prose-invert prose-slate max-w-none text-sm pl-6">
                          {renderFormattedText(issue.suggestion)}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* No Issues Found */}
      {(!result.issues || result.issues.length === 0) && (
        <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-green-500/20 rounded-full p-3">
              <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-green-400 mb-1">Great Job!</h3>
              <p className="text-green-300">No issues detected in your code.</p>
            </div>
          </div>
        </div>
      )}

      {/* Metadata */}
      {result.metadata && (
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
            <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Analysis Metadata</span>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-slate-500">Language</span>
              <p className="text-slate-300 font-medium capitalize">{result.metadata.language}</p>
            </div>
            <div>
              <span className="text-slate-500">Lines</span>
              <p className="text-slate-300 font-medium">{result.metadata.lines}</p>
            </div>
            <div>
              <span className="text-slate-500">Characters</span>
              <p className="text-slate-300 font-medium">{result.metadata.characters?.toLocaleString()}</p>
            </div>
            <div>
              <span className="text-slate-500">Analyzed At</span>
              <p className="text-slate-300 font-medium">
                {new Date(result.metadata.analyzedAt).toLocaleTimeString()}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalysisResult;