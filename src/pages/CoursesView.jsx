import React from 'react';
import CourseCards from '../components/CourseCards';

const CoursesView = () => {
  return (
    <div className="animate-fade-in" style={{ padding: '24px 0' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>Your Courses</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>Manage and track all your enrolled and prospective classes.</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '32px' }}>
        {/* Sidebar Filters */}
        <div className="glass-panel" style={{ padding: '24px', height: 'fit-content' }}>
          <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>Filter Courses</h3>
          
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', color: 'var(--text-secondary)' }}>Status</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', cursor: 'pointer' }}>
                <input type="checkbox" defaultChecked /> Enrolled
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', cursor: 'pointer' }}>
                <input type="checkbox" defaultChecked /> Waitlisted
              </label>
            </div>
          </div>
          
          <div>
            <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', color: 'var(--text-secondary)' }}>Credits</label>
            <select style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: '#fff', borderRadius: '8px', outline: 'none' }}>
              <option value="all" style={{ color: '#000' }}>All Credits</option>
              <option value="3" style={{ color: '#000' }}>3 Credits</option>
              <option value="4" style={{ color: '#000' }}>4 Credits</option>
            </select>
          </div>
        </div>

        {/* Content */}
        <div>
          <div style={{ marginBottom: '24px' }}>
            <input 
              type="text" 
              placeholder="Search courses by name or code..." 
              style={{ width: '100%', padding: '12px 16px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: '#fff', fontSize: '14px', outline: 'none' }} 
            />
          </div>
          <CourseCards />
        </div>
      </div>
    </div>
  );
};

export default CoursesView;
