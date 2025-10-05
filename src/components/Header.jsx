import React from 'react'

const Header = ({ postCount }) => {
  return (
    <header className="bg-white/10 backdrop-blur-md border-b border-white/20 shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-bold text-lg">B</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">BlogHub</h1>
              <p className="text-blue-100 text-sm">Amazing Content Daily</p>
            </div>
          </div>

          {/* Stats and Search */}
          <div className="flex items-center space-x-6">
            <div className="text-center">
              <p className="text-white text-sm">Total Posts</p>
              <p className="text-2xl font-bold text-white">{postCount}</p>
            </div>
            
            <div className="relative">
              <input
                type="text"
                placeholder="Search posts..."
                className="pl-10 pr-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-blue-100 focus:outline-none focus:ring-2 focus:ring-white/50 w-48"
              />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <span className="text-white">🔍</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </header>
  )
}

export default Header