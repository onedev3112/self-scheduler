import React from 'react';
import { Calendar, Play } from 'lucide-react';

const Hero = () => {
  return (
    <div style={{ textAlign: 'center', padding: '64px 0 48px', position: 'relative' }}>
      {/* Background glow */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '600px', height: '400px', background: 'radial-gradient(circle, rgba(11,26,43,0.8) 0%, rgba(5,11,20,0) 70%)', zIndex: -1 }}></div>
      <div style={{ position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%, -50%)', width: '300px', height: '200px', background: 'radial-gradient(circle, rgba(255,106,0,0.15) 0%, rgba(5,11,20,0) 70%)', zIndex: -1 }}></div>

      <h1 style={{ fontSize: '56px', fontWeight: '700', lineHeight: '1.1', marginBottom: '16px', letterSpacing: '-1px' }}>
        Build a <span className="text-orange">Conflict-Free</span><br />
        Schedule in Seconds.
      </h1>
      <p style={{ fontSize: '18px', color: 'var(--text-secondary)', marginBottom: '32px', maxWidth: '600px', margin: '0 auto 32px' }}>
        AI-powered planner that syncs with your real life. Designed to keep your courses, gym times, and personal tasks perfectly balanced.
      </p>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
        <button className="btn-primary" style={{ padding: '12px 24px', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Play size={18} fill="currentColor" /> Generate Smart Schedule
        </button>
        <button className="btn-outline" style={{ padding: '12px 24px', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Calendar size={18} /> Import Courses
        </button>
      </div>
    </div>
  );
};

export default Hero;
