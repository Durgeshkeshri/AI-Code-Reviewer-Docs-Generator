import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import History from './pages/History';
import { checkHealth, isApiReachable } from './services/api';
import ErrorMessage from './components/ErrorMessage';

function App() {
  const [apiStatus, setApiStatus] = useState('checking');
  const [showApiError, setShowApiError] = useState(false);

  useEffect(() => {
    checkApiHealth();
    
    const interval = setInterval(() => {
      checkApiHealth();
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const checkApiHealth = async () => {
    try {
      const reachable = await isApiReachable();
      
      if (reachable) {
        setApiStatus('online');
        setShowApiError(false);
      } else {
        setApiStatus('offline');
        setShowApiError(true);
      }
    } catch (error) {
      console.error('API health check failed:', error);
      setApiStatus('offline');
      setShowApiError(true);
    }
  };

  return (
    <Router>
      <div className="min-h-screen bg-slate-950">
        <Header />
        
        {showApiError && (
          <div className="container mx-auto px-4 pt-4">
            <ErrorMessage
              message="Cannot connect to the API server. Please ensure the backend is running on http://localhost:5000"
              type="warning"
              onClose={() => setShowApiError(false)}
            />
          </div>
        )}

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/history" element={<History />} />
          <Route path="*" element={
            <div className="min-h-screen bg-linear-to-b from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-6xl font-bold text-slate-700 mb-4">404</h1>
                <h2 className="text-2xl font-semibold text-white mb-4">Page Not Found</h2>
                <p className="text-slate-400 mb-6">The page you're looking for doesn't exist.</p>
                <a
                  href="/"
                  className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors inline-flex items-center space-x-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  <span>Go Home</span>
                </a>
              </div>
            </div>
          } />
        </Routes>

        <footer className="bg-slate-900 border-t border-slate-800 mt-16">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="text-slate-400 text-sm mb-4 md:mb-0">
                <p>© 2025 AI Code Reviewer. Powered by Google Gemini AI.</p>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${
                    apiStatus === 'online' ? 'bg-green-400 animate-pulse' :
                    apiStatus === 'offline' ? 'bg-red-400' :
                    'bg-yellow-400 animate-pulse'
                  }`}></div>
                  <span className="text-xs text-slate-500">
                    API: {apiStatus === 'online' ? 'Connected' : apiStatus === 'offline' ? 'Disconnected' : 'Checking...'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;