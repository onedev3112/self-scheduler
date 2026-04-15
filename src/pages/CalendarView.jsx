import React from 'react';
import CalendarEngine from '../components/CalendarEngine';

const CalendarView = () => {
  return (
    <div className="animate-fade-in" style={{ padding: '24px 0' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>Full Calendar</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>Detailed view of your weekly schedule.</p>
      <div style={{ height: '70vh' }}>
        <CalendarEngine />
      </div>
    </div>
  );
};

export default CalendarView;
