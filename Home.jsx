import React, { useState } from 'react';
import ServiceForm from './ServiceForm';
import ServiceDetails from './ServiceDetails';
import './ServiceForm.css';

const Home = () => {
  const [view, setView] = useState('form'); // 'form' or 'details'

  const handleViewChange = (newView) => {
    setView(newView);
  };

  return (
    <div className="home-container">
      {/* Tab Navigation */}
      <div className="tab-navigation">
        <button 
          className={`tab-button ${view === 'form' ? 'active' : ''}`}
          onClick={() => handleViewChange('form')}
        >
          Submit Request
        </button>
        <button 
          className={`tab-button ${view === 'details' ? 'active' : ''}`}
          onClick={() => handleViewChange('details')}
        >
          View Requests
        </button>
      </div>

      {/* Content Area */}
      <div className="content-area">
        {view === 'form' && <ServiceForm />}
        {view === 'details' && <ServiceDetails />}
      </div>
    </div>
  );
};

export default Home;
