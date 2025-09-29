import React, { useState, useEffect, useMemo } from 'react';
import { Filters, College } from '../types';
import { collegesData } from '../data/colleges';
import FilterPanel from '../components/FilterPanel';
import CollegeCard from '../components/CollegeCard';
import { BookOpen } from 'lucide-react';

const CollegesPage: React.FC = () => {
  const [filters, setFilters] = useState<Filters>({
    location: 'All',
    course: 'All',
    feeMin: 0,
    feeMax: 300000,
    search: ''
  });

  const filteredColleges = useMemo(() => {
    return collegesData.filter((college: College) => {
      // Location filter
      if (filters.location !== 'All' && college.location !== filters.location) {
        return false;
      }

      // Course filter
      if (filters.course !== 'All' && college.course !== filters.course) {
        return false;
      }

      // Fee range filter
      if (college.fee < filters.feeMin || college.fee > filters.feeMax) {
        return false;
      }

      // Search filter
      if (filters.search && !college.name.toLowerCase().includes(filters.search.toLowerCase())) {
        return false;
      }

      return true;
    });
  }, [filters]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-3 rounded-xl">
              <BookOpen className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            College Directory
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover and compare top colleges across India. Use our advanced filters to find the perfect match for your educational goals.
          </p>
        </div>

        {/* Filters */}
        <FilterPanel
          filters={filters}
          onFiltersChange={setFilters}
          totalResults={filteredColleges.length}
        />

        {/* Results */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Search Results
          </h2>
          <p className="text-gray-600 mt-2">
            {filteredColleges.length > 0
              ? `Found ${filteredColleges.length} college${filteredColleges.length !== 1 ? 's' : ''} matching your criteria`
              : 'No colleges found matching your criteria. Try adjusting your filters.'
            }
          </p>
        </div>

        {/* College Cards */}
        {filteredColleges.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredColleges.map((college) => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="bg-gray-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
              <BookOpen className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Colleges Found</h3>
            <p className="text-gray-600 mb-6">
              We couldn't find any colleges matching your current filters.
            </p>
            <button
              onClick={() => setFilters({
                location: 'All',
                course: 'All',
                feeMin: 0,
                feeMax: 300000,
                search: ''
              })}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CollegesPage;