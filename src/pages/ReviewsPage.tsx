import React from 'react';
import { Star, Clock, Users } from 'lucide-react';

const ReviewsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-white rounded-2xl shadow-xl p-12">
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-4 rounded-full w-20 h-20 mx-auto mb-8">
            <Star className="h-12 w-12 text-white" />
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Reviews Page Coming Soon
          </h1>
          
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            We're working hard to bring you authentic student reviews and ratings for all colleges. 
            This feature will help you make more informed decisions about your education.
          </p>

          {/* Feature Preview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="p-6 bg-gray-50 rounded-xl">
              <div className="bg-blue-100 p-3 rounded-lg w-12 h-12 mx-auto mb-4">
                <Star className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Student Ratings</h3>
              <p className="text-gray-600 text-sm">Comprehensive ratings on academics, campus life, and facilities</p>
            </div>
            
            <div className="p-6 bg-gray-50 rounded-xl">
              <div className="bg-green-100 p-3 rounded-lg w-12 h-12 mx-auto mb-4">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Verified Reviews</h3>
              <p className="text-gray-600 text-sm">Only authentic reviews from current and former students</p>
            </div>
            
            <div className="p-6 bg-gray-50 rounded-xl">
              <div className="bg-purple-100 p-3 rounded-lg w-12 h-12 mx-auto mb-4">
                <Clock className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Recent Updates</h3>
              <p className="text-gray-600 text-sm">Fresh reviews and updates to keep you informed</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-xl border border-blue-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Get Notified</h3>
            <p className="text-gray-600 mb-6">
              Be the first to know when reviews go live. We'll send you an update as soon as this feature is available.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-300">
                Notify Me
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewsPage;