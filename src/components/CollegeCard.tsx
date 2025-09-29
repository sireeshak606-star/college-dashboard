import React from 'react';
import { MapPin, BookOpen, IndianRupee } from 'lucide-react';
import { College } from '../types';

interface CollegeCardProps {
  college: College;
}

const CollegeCard: React.FC<CollegeCardProps> = ({ college }) => {
  const formatFee = (fee: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(fee);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 overflow-hidden">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-900 leading-tight pr-4">
            {college.name}
          </h3>
          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1 rounded-full text-sm font-medium">
            {formatFee(college.fee)}
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center text-gray-600">
            <MapPin className="h-5 w-5 text-blue-500 mr-3" />
            <span className="font-medium">{college.location}</span>
          </div>
          
          <div className="flex items-center text-gray-600">
            <BookOpen className="h-5 w-5 text-indigo-500 mr-3" />
            <span className="font-medium">{college.course}</span>
          </div>
        </div>
        
        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center space-x-1 text-emerald-600">
            <IndianRupee className="h-4 w-4" />
            <span className="text-sm font-medium">Annual Fee</span>
          </div>
          <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 text-sm">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default CollegeCard;