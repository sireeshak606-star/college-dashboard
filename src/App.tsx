import React, { useState } from 'react';
import { Page } from './types';
import NavBar from './components/NavBar';
import HomePage from './pages/HomePage';
import CollegesPage from './pages/CollegesPage';
import ReviewsPage from './pages/ReviewsPage';
import LogoutPage from './pages/LogoutPage';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'colleges':
        return <CollegesPage />;
      case 'reviews':
        return <ReviewsPage />;
      case 'logout':
        return <LogoutPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar currentPage={currentPage} onNavigate={handleNavigate} />
      {renderCurrentPage()}
    </div>
  );
}

export default App;