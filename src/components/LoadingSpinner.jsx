import React from 'react'

const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      {/* Main Spinner */}
      <div className="relative mb-6">
        <div className="w-20 h-20 border-4 border-white/20 rounded-full"></div>
        <div className="w-20 h-20 border-4 border-t-transparent border-white rounded-full absolute top-0 left-0 animate-spin"></div>
        
        {/* Pulsing Effect */}
        <div className="w-24 h-24 bg-white/10 rounded-full absolute -top-2 -left-2 animate-ping"></div>
      </div>

      {/* Loading Text */}
      <div className="text-center">
        <h3 className="text-2xl font-bold text-white mb-2">Loading Awesome Content</h3>
        <p className="text-blue-100">Please wait while we prepare your reading experience...</p>
      </div>

      {/* Progress Dots */}
      <div className="flex space-x-2 mt-6">
        {[0, 1, 2].map((dot) => (
          <div
            key={dot}
            className="w-3 h-3 bg-white rounded-full animate-bounce"
            style={{ animationDelay: `${dot * 0.2}s` }}
          ></div>
        ))}
      </div>

      {/* Stats Preview */}
      <div className="grid grid-cols-3 gap-8 mt-8 text-center">
        {[
          { label: 'Posts', value: '100+' },
          { label: 'Writers', value: '50+' },
          { label: 'Categories', value: '12' }
        ].map((stat, index) => (
          <div className="text-white" key={index}>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-blue-100 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default LoadingSpinner