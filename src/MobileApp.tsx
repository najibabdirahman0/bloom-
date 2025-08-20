import React from 'react';
import { Play } from 'lucide-react';

const MobileApp = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white shadow-lg z-50">
        <nav className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold">
                B
              </div>
              <span className="text-2xl font-bold text-blue-500">Bloom</span>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile App Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-8 text-gray-900">
            Learn on the go with our mobile app
          </h2>
          <div className="space-y-8">
            <div className="flex space-x-4">
              <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <h4 className="font-semibold mb-2">Sign up and set your goals</h4>
                <p className="text-gray-600">Create your profile and tell us what you want to learn. We'll customize your experience.</p>
              </div>
            </div>
            <div className="flex space-x-4">
              <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <h4 className="font-semibold mb-2">Practice with AI tools</h4>
                <p className="text-gray-600">Use our AI interview coach or study buddy to master your subjects at your own pace.</p>
              </div>
            </div>
            <div className="flex space-x-4">
              <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <h4 className="font-semibold mb-2">Connect with peers</h4>
                <p className="text-gray-600">Join video sessions with other learners to discuss concepts and solve problems together.</p>
              </div>
            </div>
          </div>
          <button className="mt-8 px-8 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transform hover:-translate-y-0.5 transition-all">
            Download the App
          </button>
        </div>
      </section>
    </div>
  );
};

export default MobileApp;
