import React, { useState } from 'react'

const PostCard = ({ post }) => {
  const [isLiked, setIsLiked] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)

  const handleLike = () => {
    setIsLiked(!isLiked)
  }

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked)
  }

  return (
    <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-gray-100 overflow-hidden flex flex-col h-full">
      {/* Card Header with Gradient */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4">
        <div className="flex justify-between items-center text-white">
          <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold">
            #{post.id}
          </span>
          <div className="flex items-center space-x-2">
            <span className="text-sm bg-black/20 px-2 py-1 rounded">User_{post.id}</span>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1">
        <h3 className="font-bold text-gray-800 text-lg mb-3 line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors duration-300">
          {post.title}
        </h3>
        <p className="text-gray-600 leading-relaxed line-clamp-3 mb-4">
          {post.body}
        </p>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {['Tech', 'Blog', 'Story'].slice(0, post.id % 3 + 1).map((tag) => (
            <span
              key={tag}
              className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Card Footer */}
      <div className="px-5 py-4 border-t border-gray-100 bg-gray-50">
        <div className="flex justify-between items-center">
          {/* Read More Button */}
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 hover:scale-105 flex items-center space-x-2">
            <span>Read More</span>
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </button>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            {/* Like Button */}
            <button
              onClick={handleLike}
              className={`p-2 rounded-full transition-all duration-300 ${
                isLiked 
                  ? 'bg-red-100 text-red-500 scale-110' 
                  : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
              }`}
            >
              ♥
            </button>

            {/* Bookmark Button */}
            <button
              onClick={handleBookmark}
              className={`p-2 rounded-full transition-all duration-300 ${
                isBookmarked 
                  ? 'bg-yellow-100 text-yellow-500 scale-110' 
                  : 'text-gray-400 hover:text-yellow-500 hover:bg-yellow-50'
              }`}
            >
              ⭐
            </button>

            {/* Share Button */}
            <button className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-full transition-colors duration-200">
              ↗
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-200">
          <div className="flex space-x-4 text-sm text-gray-500">
            <span>👁️ {Math.floor(Math.random() * 100) + 50}</span>
            <span>💬 {Math.floor(Math.random() * 20)}</span>
          </div>
          <span className="text-xs text-gray-400">
            {Math.floor(Math.random() * 12) + 1}h ago
          </span>
        </div>
      </div>
    </div>
  )
}

export default PostCard;