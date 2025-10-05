import React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-black/20 border-t border-white/10">
      <div className="container mx-auto px-6 py-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Company Info */}
          <div >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-bold">B</span>
              </div>
              <h3 className="text-xl font-bold text-white">BlogHub</h3>
            </div>
            <p className="text-blue-100 mb-4 max-w-md">
              Discover amazing content and connect with writers from around the world. 
              Your daily dose of inspiration and knowledge.
            </p>
            <div className="flex space-x-4">
              {['📘', '🐦', '📷', '💼'].map((icon, index) => (
                <button
                  key={index}
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors duration-200 text-white"
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>



          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-4">Newsletter</h4>
            <p className="text-blue-100 mb-3">Stay updated with our latest posts</p>
            <div className="flex space-x-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-100 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
              />
              <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-200 text-sm">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-blue-100 text-sm">
            &copy; {currentYear} BlogHub. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            {['Terms', 'Privacy', 'Cookies'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-blue-100 hover:text-white text-sm transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer