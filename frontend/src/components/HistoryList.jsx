import React, { useState, useEffect } from 'react';
import { getHistory, clearHistory } from '../services/api';
import Loading, { Skeleton } from './Loading';
import ErrorMessage, { EmptyState } from './ErrorMessage';
import { QUALITY_RANGES, APP_CONFIG } from '../utils/constants';

const HistoryList = ({ onSelectAnalysis }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [filterLanguage, setFilterLanguage] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getHistory();
      setHistory(data.analyses || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClearHistory = async () => {
    try {
      await clearHistory();
      setHistory([]);
      setShowClearConfirm(false);
    } catch (err) {
      setError(err.message);
    }
  };

  const getQualityConfig = (score) => {
    if (!score) return null;
    if (score >= QUALITY_RANGES.excellent.min) return QUALITY_RANGES.excellent;
    if (score >= QUALITY_RANGES.good.min) return QUALITY_RANGES.good;
    if (score >= QUALITY_RANGES.fair.min) return QUALITY_RANGES.fair;
    return QUALITY_RANGES.poor;
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const then = new Date(timestamp);
    const diffInSeconds = Math.floor((now - then) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  const getLanguageIcon = (language) => {
    const icons = {
      javascript: '🟨',
      python: '🐍',
      java: '☕',
    };
    return icons[language.toLowerCase()] || '📄';
  };

  const filteredHistory = history.filter(item => {
    if (filterLanguage === 'all') return true;
    return item.language === filterLanguage;
  });

  const sortedHistory = [...filteredHistory].sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.timestamp) - new Date(a.timestamp);
    } else if (sortBy === 'oldest') {
      return new Date(a.timestamp) - new Date(b.timestamp);
    } else if (sortBy === 'quality') {
      return (b.qualityScore || 0) - (a.qualityScore || 0);
    }
    return 0;
  });

  const uniqueLanguages = [...new Set(history.map(item => item.language))];

  if (loading) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-24" count={5} />
      </div>
    );
  }

  if (error) {
    return (
      <ErrorMessage 
        message={error} 
        type="error"
        onClose={() => setError(null)}
      />
    );
  }

  if (history.length === 0) {
    return (
      <EmptyState
        icon={
          <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        }
        title="No Analysis History"
        message="Your recent code analyses will appear here. Start by analyzing some code!"
        actionLabel="Go to Analyzer"
        onAction={() => window.location.href = '/'}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with Filters */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">Analysis History</h2>
            <p className="text-slate-400 text-sm">
              {sortedHistory.length} of {APP_CONFIG.HISTORY_LIMIT} analyses saved
            </p>
          </div>

          <button
            onClick={() => setShowClearConfirm(true)}
            disabled={history.length === 0}
            className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded-lg transition-colors text-sm flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span>Clear History</span>
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Language Filter */}
          <div className="flex-1">
            <label className="block text-xs text-slate-400 mb-1">Filter by Language</label>
            <select
              value={filterLanguage}
              onChange={(e) => setFilterLanguage(e.target.value)}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Languages</option>
              {uniqueLanguages.map(lang => (
                <option key={lang} value={lang}>
                  {getLanguageIcon(lang)} {lang.charAt(0).toUpperCase() + lang.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div className="flex-1">
            <label className="block text-xs text-slate-400 mb-1">Sort by</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="quality">Quality Score</option>
            </select>
          </div>
        </div>
      </div>

      {/* History Items */}
      <div className="space-y-3">
        {sortedHistory.map((item, index) => {
          const qualityConfig = getQualityConfig(item.qualityScore);

          return (
            <div
              key={item.id || index}
              onClick={() => onSelectAnalysis && onSelectAnalysis(item)}
              className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 hover:bg-slate-800 hover:border-slate-600 transition-all duration-200 cursor-pointer group"
            >
              <div className="flex items-start justify-between gap-4">
                {/* Left Side - Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-3 mb-3">
                    {/* Language Badge */}
                    <span className="px-3 py-1 bg-slate-900 border border-slate-700 rounded-lg text-sm font-medium text-slate-300">
                      {getLanguageIcon(item.language)} {item.language.charAt(0).toUpperCase() + item.language.slice(1)}
                    </span>

                    {/* Quality Score Badge */}
                    {qualityConfig && (
                      <span className={`px-3 py-1 ${qualityConfig.bgColor} ${qualityConfig.textColor} rounded-lg text-sm font-semibold`}>
                        {item.qualityScore}/100
                      </span>
                    )}

                    {/* Timestamp */}
                    <span className="text-xs text-slate-500">
                      {formatTimeAgo(item.timestamp)}
                    </span>
                  </div>

                  {/* Code Preview */}
                  <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
                    <pre className="text-sm text-slate-300 font-mono overflow-hidden text-ellipsis whitespace-nowrap">
                      {item.code}
                    </pre>
                  </div>
                </div>

                {/* Right Side - View Button */}
                <button className="shrink-0 p-2 bg-slate-700 group-hover:bg-primary-600 rounded-lg transition-colors">
                  <svg className="w-5 h-5 text-slate-300 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Clear Confirmation Modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 max-w-md w-full shadow-2xl animate-slide-down">
            <div className="flex items-start space-x-4">
              <div className="bg-red-500/10 rounded-full p-3">
                <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white mb-2">Clear History?</h3>
                <p className="text-slate-400 text-sm mb-4">
                  This will permanently delete all {history.length} analysis records from your session. This action cannot be undone.
                </p>
                <div className="flex space-x-3">
                  <button
                    onClick={handleClearHistory}
                    className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors font-medium"
                  >
                    Clear All
                  </button>
                  <button
                    onClick={() => setShowClearConfirm(false)}
                    className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg transition-colors font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoryList;