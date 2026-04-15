import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import CalendarView from './pages/CalendarView';
import CoursesView from './pages/CoursesView';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Header />
        
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/calendar" element={<CalendarView />} />
          <Route path="/courses" element={<CoursesView />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
