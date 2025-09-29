import React from 'react';
import { Search, MapPin, BookOpen, IndianRupee, Filter } from 'lucide-react';
import { Filters } from '../types';
import { locations, courses } from '../data/colleges';

interface FilterPanelProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
  totalResults: number;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ filters, onFiltersChange, totalResults }) => {
  const handleFilterChange = (key: keyof Filters, value: string | number) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const clearFilters = () => {
    onFiltersChange({
      location: 'All',
      course: 'All',
      feeMin: 0,
      feeMax: 300000,
      search: ''
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Filter className="h-6 w-6 text-blue-600" />
          <h2 className="text-xl font-bold text-gray-900">Filter Colleges</h2>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
            {totalResults} results
          </span>
          <button
            onClick={clearFilters}
            className="text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors duration-300"
          >
            Clear All
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Search */}
        <div className="space-y-2">
          <label className="flex items-center text-sm font-medium text-gray-700">
            <Search className="h-4 w-4 mr-2 text-gray-500" />
            Search College
          </label>
          <input
            type="text"
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            placeholder="Enter college name..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
          />
        </div>

        {/* Location Filter */}
        <div className="space-y-2">
          <label className="flex items-center text-sm font-medium text-gray-700">
            <MapPin className="h-4 w-4 mr-2 text-gray-500" />
            Location
          </label>
          <select
            value={filters.location}
            onChange={(e) => handleFilterChange('location', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
          >
            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        {/* Course Filter */}
        <div className="space-y-2">
          <label className="flex items-center text-sm font-medium text-gray-700">
            <BookOpen className="h-4 w-4 mr-2 text-gray-500" />
            Course
          </label>
          <select
            value={filters.course}
            onChange={(e) => handleFilterChange('course', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
          >
            {courses.map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </select>
        </div>

        {/* Fee Range */}
        <div className="space-y-2">
          <label className="flex items-center text-sm font-medium text-gray-700">
            <IndianRupee className="h-4 w-4 mr-2 text-gray-500" />
            Fee Range
          </label>
          <div className="space-y-2">
            <div className="flex space-x-2">
              <input
                type="number"
                value={filters.feeMin}
                onChange={(e) => handleFilterChange('feeMin', parseInt(e.target.value) || 0)}
                placeholder="Min"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
              />
              <input
                type="number"
                value={filters.feeMax}
                onChange={(e) => handleFilterChange('feeMax', parseInt(e.target.value) || 300000)}
                placeholder="Max"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
              />
            </div>
            <div className="text-xs text-gray-500 text-center">
              ₹{filters.feeMin.toLocaleString()} - ₹{filters.feeMax.toLocaleString()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;