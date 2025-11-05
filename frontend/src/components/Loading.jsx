import React from 'react';

const Loading = ({ message = 'Loading...', size = 'medium', fullScreen = false }) => {
  const sizeClasses = {
    small: 'w-6 h-6',
    medium: 'w-12 h-12',
    large: 'w-16 h-16',
  };

  const containerClasses = fullScreen
    ? 'fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50'
    : 'flex items-center justify-center py-8';

  return (
    <div className={containerClasses}>
      <div className="flex flex-col items-center space-y-4 animate-fade-in">
        {/* Spinner */}
        <div className="relative">
          {/* Outer spinning ring */}
          <div className={`${sizeClasses[size]} border-4 border-slate-700 border-t-primary-500 rounded-full animate-spin`}></div>
          
          {/* Inner pulsing circle */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-3 h-3 bg-primary-500 rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Loading Message */}
        {message && (
          <div className="text-center">
            <p className="text-slate-300 font-medium animate-pulse">
              {message}
            </p>
            <div className="flex items-center justify-center space-x-1 mt-2">
              <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Inline Loading Component (for buttons, etc.)
export const InlineLoading = ({ size = 'small', className = '' }) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-6 h-6',
  };

  return (
    <div className={`${sizeClasses[size]} border-2 border-slate-400 border-t-white rounded-full animate-spin ${className}`}></div>
  );
};

// Skeleton Loader
export const Skeleton = ({ className = '', count = 1 }) => {
  return (
    <>
      {[...Array(count)].map((_, i) => (
        <div
          key={i}
          className={`bg-slate-800 rounded animate-pulse ${className}`}
          style={{ animationDelay: `${i * 100}ms` }}
        ></div>
      ))}
    </>
  );
};

// Loading Card
export const LoadingCard = () => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 animate-fade-in">
      <div className="space-y-4">
        <Skeleton className="h-6 w-1/3" />
        <Skeleton className="h-4 w-full" count={3} />
        <Skeleton className="h-4 w-2/3" />
      </div>
    </div>
  );
};

// Loading Dots Animation
export const LoadingDots = ({ className = '' }) => {
  return (
    <div className={`flex items-center space-x-1 ${className}`}>
      <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
      <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
      <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
    </div>
  );
};

// Spinner only (no message)
export const Spinner = ({ size = 'medium', className = '' }) => {
  const sizeClasses = {
    small: 'w-4 h-4 border-2',
    medium: 'w-8 h-8 border-3',
    large: 'w-12 h-12 border-4',
  };

  return (
    <div className={`${sizeClasses[size]} border-slate-700 border-t-primary-500 rounded-full animate-spin ${className}`}></div>
  );
};

export default Loading;