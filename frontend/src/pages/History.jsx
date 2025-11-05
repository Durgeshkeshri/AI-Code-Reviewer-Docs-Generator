import React from 'react';
import { useNavigate } from 'react-router-dom';
import HistoryList from '../components/HistoryList';

const History = () => {
  const navigate = useNavigate();

  const handleSelectAnalysis = (analysis) => {
    console.log('Selected analysis:', analysis);
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-950 via-slate-900 to-slate-950">
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Analysis History
              </h1>
              <p className="text-slate-400">
                View and manage your recent code analyses
              </p>
            </div>

            <button
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-all duration-200 font-medium flex items-center space-x-2 shadow-lg hover:shadow-glow"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>New Analysis</span>
            </button>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-500/10 rounded-lg p-3">
                  <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Session Storage</p>
                  <p className="text-lg font-semibold text-white">Last 10 Analyses</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/30 border border-slate-700/50 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <div className="bg-green-500/10 rounded-lg p-3">
                  <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Auto-Delete</p>
                  <p className="text-lg font-semibold text-white">Oldest First</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/30 border border-slate-700/50 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <div className="bg-purple-500/10 rounded-lg p-3">
                  <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Quality Tracking</p>
                  <p className="text-lg font-semibold text-white">Score Based</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* History List Component */}
        <HistoryList onSelectAnalysis={handleSelectAnalysis} />

        {/* Help Section */}
        <div className="mt-8 bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>About History</span>
          </h3>
          <div className="space-y-3 text-sm text-slate-400">
            <p className="flex items-start space-x-2">
              <span className="text-primary-400 mt-0.5">•</span>
              <span>History is stored in your browser session and will be cleared when you close the browser or clear cookies.</span>
            </p>
            <p className="flex items-start space-x-2">
              <span className="text-primary-400 mt-0.5">•</span>
              <span>Only the last 10 analyses are saved. Older analyses are automatically removed.</span>
            </p>
            <p className="flex items-start space-x-2">
              <span className="text-primary-400 mt-0.5">•</span>
              <span>Each history item shows a preview of your code, language, quality score, and timestamp.</span>
            </p>
            <p className="flex items-start space-x-2">
              <span className="text-primary-400 mt-0.5">•</span>
              <span>Use filters to find specific analyses by language or sort by different criteria.</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default History;