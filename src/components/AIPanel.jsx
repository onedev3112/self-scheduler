import React, { useState } from 'react';
import { Bot, Sparkles, AlertCircle, RefreshCw, CheckCircle2 } from 'lucide-react';

const AIPanel = () => {
  const [syncState, setSyncState] = useState('idle'); // idle, syncing, success

  const handleSync = () => {
    setSyncState('syncing');
    setTimeout(() => {
      setSyncState('success');
      setTimeout(() => setSyncState('idle'), 3000);
    }, 2000);
  };

  return (
    <div style={{ width: '35%', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* AI Assistant + Score */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-orange), #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Bot size={20} color="#fff" />
          </div>
          <div>
            <h2 style={{ fontSize: '18px' }}>AI Assistant</h2>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Ready to optimize</div>
          </div>
        </div>

        <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '12px', marginBottom: '24px', border: '1px solid var(--glass-border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Schedule Score</span>
            <span style={{ fontSize: '16px', fontWeight: '700', color: '#10b981' }}>8.7 / 10</span>
          </div>
          <div style={{ height: '6px', background: 'var(--glass-bg)', borderRadius: '3px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: '87%', background: 'linear-gradient(90deg, #3b82f6, #10b981)', borderRadius: '3px' }}></div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', fontSize: '12px', color: 'var(--text-secondary)' }}>
            <span>Energy: Good</span>
            <span>Efficiency: High</span>
          </div>
        </div>

        <div style={{ position: 'relative' }}>
          <input type="text" placeholder="e.g. Try to avoid morning classes..." style={{ width: '100%', padding: '12px 16px', paddingRight: '48px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: '#fff', fontSize: '14px', outline: 'none' }} />
          <button style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer' }}>
            <Sparkles size={20} color="var(--accent-orange)" />
          </button>
        </div>
      </div>

      {/* Alerts */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '16px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <AlertCircle size={18} /> Alerts & Warnings
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ padding: '12px', background: 'rgba(255,106,0,0.1)', borderLeft: '3px solid var(--accent-orange)', borderRadius: '0 8px 8px 0', fontSize: '14px' }}>
            <strong className="text-orange">Conflict:</strong> Wednesday 11:00 AM. Gym overlaps with Math 202.
          </div>
          <div style={{ padding: '12px', background: 'rgba(245,158,11,0.1)', borderLeft: '3px solid #f59e0b', borderRadius: '0 8px 8px 0', fontSize: '14px' }}>
            <strong style={{ color: '#f59e0b' }}>Course Risk:</strong> BIO 101 only has 3 seats left.
          </div>
        </div>
      </div>

      {/* Sync Panel */}
      <div className="glass-card" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '16px', marginBottom: '16px' }}>Google Calendar Sync</h3>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Status:</span>
          {syncState === 'idle' && <span style={{ fontSize: '14px', color: '#ef4444', display: 'flex', alignItems: 'center', gap: '6px' }}><XCircle size={14} /> Not connected</span>}
          {syncState === 'syncing' && <span style={{ fontSize: '14px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}><RefreshCw size={14} className="spin-anim" /> Syncing...</span>}
          {syncState === 'success' && <span style={{ fontSize: '14px', color: '#10b981', display: 'flex', alignItems: 'center', gap: '6px' }}><CheckCircle2 size={14} /> Synced</span>}
        </div>
        
        <button className="btn-outline" onClick={handleSync} disabled={syncState === 'syncing'} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', position: 'relative', overflow: 'hidden' }}>
          {syncState === 'syncing' ? (
            <><RefreshCw size={18} className="spin-anim" /> Connecting...</>
          ) : syncState === 'success' ? (
            <><CheckCircle2 size={18} color="#10b981" /> Re-sync Now</>
          ) : (
            <>Connect Google Calendar</>
          )}
        </button>

        {syncState === 'success' && (
          <div className="animate-slide-up" style={{ position: 'absolute', bottom: '24px', left: '50%', transform: 'translateX(-50%)', background: '#10b981', color: '#fff', padding: '12px 24px', borderRadius: '8px', zIndex: 1000, boxShadow: '0 4px 20px rgba(16,185,129,0.4)', fontSize: '14px', fontWeight: '500' }}>
            Calendar synced successfully ✅
          </div>
        )}
      </div>
    </div>
  );
};

// Mini stub for XCircle missing import
const XCircle = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
);

export default AIPanel;
