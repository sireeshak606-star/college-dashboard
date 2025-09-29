import React from 'react';
import { LogOut, CheckCircle } from 'lucide-react';
import { Page } from '../types';

interface LogoutPageProps {
  onNavigate: (page: Page) => void;
}

const LogoutPage: React.FC<LogoutPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md w-full mx-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-4 rounded-full w-20 h-20 mx-auto mb-8">
            <CheckCircle className="h-12 w-12 text-white" />
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Successfully Logged Out
          </h1>
          
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            You have been logged out safely. Thank you for using EduSearch to explore college options.
          </p>

          <div className="space-y-4">
            <button
              onClick={() => onNavigate('home')}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-6 rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-300"
            >
              Return to Home
            </button>
            
            <button
              onClick={() => onNavigate('colleges')}
              className="w-full bg-gray-100 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-200 transition-colors duration-300"
            >
              Continue Browsing Colleges
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500 mb-4">
              Want to stay connected?
            </p>
            <div className="flex justify-center space-x-4">
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                Follow on Social Media
              </button>
              <span className="text-gray-300">•</span>
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                Subscribe to Newsletter
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoutPage;