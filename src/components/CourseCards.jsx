import React from 'react';
import { ArrowRight, Users, Flame } from 'lucide-react';

const CourseCards = () => {
  const courses = [
    { title: 'Computer Science 101', code: 'CS 101', credits: 4, seats: 45, isFullRisk: false },
    { title: 'Calculus II', code: 'MATH 202', credits: 3, seats: 12, isFullRisk: false },
    { title: 'Intro to Biology', code: 'BIO 101', credits: 3, seats: 3, isFullRisk: true },
    { title: 'World History', code: 'HIST 110', credits: 3, seats: 28, isFullRisk: false }
  ];

  return (
    <div style={{ marginTop: '24px' }}>
      <h2 style={{ fontSize: '24px', marginBottom: '24px' }}>Imported Courses</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
        {courses.map((course, idx) => (
          <div key={idx} className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>{course.code} • {course.credits} Credits</div>
                <h3 style={{ fontSize: '18px', fontWeight: '600' }}>{course.title}</h3>
              </div>
              {course.isFullRisk && (
                <div style={{ background: 'rgba(255,106,0,0.1)', color: 'var(--accent-orange)', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Flame size={14} /> Almost Full
                </div>
              )}
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '14px' }}>
              <Users size={16} /> {course.seats} seats available
            </div>
            
            <button className="btn-outline" style={{ marginTop: 'auto', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', border: '1px solid var(--glass-border)' }}>
              View Details <ArrowRight size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseCards;
