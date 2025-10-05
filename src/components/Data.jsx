
import React from 'react'
import PostCard from './PostCard'

const Datas = ({ data }) => {
  return (
    <div className="w-full">
      {/* Stats Bar */}
      <div className="flex justify-between items-center mb-8 p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20">
        <div className="text-white">
          <h2 className="text-2xl font-bold">Latest Posts</h2>
          <p className="text-blue-100">Discover amazing content from our community</p>
        </div>
        <div className="flex space-x-4 text-white">
          <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors duration-200">
            🔄 Refresh
          </button>
          <button className="px-4 py-2 bg-white text-blue-600 hover:bg-blue-50 rounded-lg font-semibold transition-colors duration-200">
            ✨ New Post
          </button>
        </div>
      </div>

      {/* Posts Grid */} 
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {data.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-12">
        <button className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold transition-all duration-300 hover:scale-105 border border-white/20">
          📚 Load More Posts
        </button>
      </div>
    </div>
  )
}

export default Datas;