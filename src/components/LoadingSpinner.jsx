import React from 'react';

const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-5 py-20">
      {/* Nested spinning rings */}
      <div className="relative w-20 h-20">
        {/* Outer ring */}
        <svg className="absolute inset-0 w-full h-full animate-spin" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="36"
            fill="none"
            stroke="url(#spinGrad1)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="180 40"
          />
          <defs>
            <linearGradient id="spinGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>
        {/* Middle ring — reverse */}
        <svg className="absolute inset-0 w-full h-full" style={{ animation: 'spin 1.2s linear infinite reverse' }} viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="26"
            fill="none"
            stroke="url(#spinGrad2)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="120 40"
          />
          <defs>
            <linearGradient id="spinGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2dd4bf" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
        {/* Center glow dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-4 h-4 rounded-full bg-cyan-400 animate-pulse shadow-lg shadow-cyan-400/60" />
        </div>
      </div>

      {/* Message */}
      <div className="text-center space-y-1">
        <p className="text-white font-medium">{message}</p>
        <div className="flex justify-center gap-1">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-cyan-400"
              style={{ animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
