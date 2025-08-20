import React from 'react'
import { Github, ExternalLink } from 'lucide-react'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="container mx-auto px-4 py-16">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">Bloom</h1>
          <p className="text-xl text-gray-300">Interactive Learning Platform</p>
        </header>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl">
            <h2 className="text-3xl font-semibold text-white mb-6">Welcome to Your Learning Journey</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white/5 rounded-xl p-6">
                <h3 className="text-xl font-medium text-white mb-3">Features</h3>
                <ul className="text-gray-300 space-y-2">
                  <li>• Interactive coding exercises</li>
                  <li>• Real-time feedback</li>
                  <li>• Progress tracking</li>
                  <li>• Community support</li>
                </ul>
              </div>
              
              <div className="bg-white/5 rounded-xl p-6">
                <h3 className="text-xl font-medium text-white mb-3">Get Started</h3>
                <p className="text-gray-300 mb-4">Clone the repository and start building your learning path.</p>
                
                <div className="flex space-x-4">
                  <a 
                    href="https://github.com/yourusername/bloom" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    <Github size={20} />
                    <span>View on GitHub</span>
                  </a>
                  
                  <a 
                    href="https://bloom.netlify.app" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    <ExternalLink size={20} />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
