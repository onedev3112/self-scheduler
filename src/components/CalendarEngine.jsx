import React from 'react';
import { AlertTriangle } from 'lucide-react';

const CalendarEngine = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const hours = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00'];

  return (
    <div className="glass-panel" style={{ flex: '1', padding: '24px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '20px' }}>Weekly Schedule</h2>
        <div style={{ display: 'flex', gap: '12px' }}>
          <span style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', background: '#3b82f6', borderRadius: '50%' }}></span> Class
          </span>
          <span style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', background: '#10b981', borderRadius: '50%' }}></span> Gym
          </span>
          <span style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', background: 'var(--accent-orange)', borderRadius: '50%' }}></span> Conflict
          </span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '60px repeat(5, 1fr)', gap: '8px', minWidth: '600px' }}>
        {/* Header Row */}
        <div style={{ borderRight: '1px solid var(--glass-border)' }}></div>
        {days.map((day) => (
          <div key={day} style={{ textAlign: 'center', padding: '12px 0', borderBottom: '1px solid var(--glass-border)', color: 'var(--text-secondary)', fontWeight: '500' }}>
            {day}
          </div>
        ))}

        {/* Grid Body */}
        {hours.map((hour) => (
          <React.Fragment key={hour}>
            <div style={{ padding: '16px 8px 0 0', textAlign: 'right', fontSize: '12px', color: 'var(--text-secondary)', borderRight: '1px solid var(--glass-border)', height: '60px' }}>
              {hour}
            </div>
            {days.map((day, idx) => (
              <div key={`${day}-${hour}`} style={{ borderBottom: '1px solid var(--glass-border)', borderRight: '1px solid var(--glass-border)', position: 'relative' }}>
                {/* Simulated blocks */}
                {hour === '10:00' && day === 'Mon' && (
                  <div className="glass-card" style={{ position: 'absolute', top: '4px', left: '4px', right: '4px', height: '110px', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)', borderLeft: '3px solid #3b82f6', padding: '8px', zIndex: 10, borderRadius: '6px' }}>
                    <div style={{ fontSize: '12px', fontWeight: '600', color: '#fff' }}>CS 101</div>
                    <div style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>Room 304</div>
                  </div>
                )}
                
                {hour === '11:00' && day === 'Wed' && (
                  <div className="glass-card conflict-pulse" style={{ position: 'absolute', top: '4px', left: '4px', right: '4px', height: '52px', background: 'rgba(255, 106, 0, 0.15)', border: '1px solid var(--accent-orange)', borderLeft: '3px solid var(--accent-orange)', padding: '6px', zIndex: 11, borderRadius: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <div style={{ fontSize: '12px', fontWeight: '600', color: '#fff' }}>Gym</div>
                      <AlertTriangle size={14} className="text-orange" />
                    </div>
                  </div>
                )}
                
                {hour === '11:00' && day === 'Wed' && (
                  <div className="glass-card" style={{ position: 'absolute', top: '30px', left: '12px', right: '-4px', height: '52px', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)', borderLeft: '3px solid #3b82f6', padding: '6px', zIndex: 10, borderRadius: '6px' }}>
                    <div style={{ fontSize: '12px', fontWeight: '600', color: '#fff' }}>Math 202</div>
                  </div>
                )}
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default CalendarEngine;
