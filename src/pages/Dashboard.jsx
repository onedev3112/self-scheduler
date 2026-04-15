import React from 'react';
import Hero from '../components/Hero';
import CalendarEngine from '../components/CalendarEngine';
import AIPanel from '../components/AIPanel';
import CourseCards from '../components/CourseCards';

const Dashboard = () => {
  return (
    <div className="animate-fade-in">
      <Hero />
      <div className="dashboard-grid">
        <CalendarEngine />
        <AIPanel />
      </div>
      <CourseCards />
    </div>
  );
};

export default Dashboard;
