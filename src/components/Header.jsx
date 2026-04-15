import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Download, Plus, User } from 'lucide-react';
import ExportModal from './ExportModal';

const Header = () => {
  const [isExportOpen, setIsExportOpen] = useState(false);

  const navLinkStyle = ({ isActive }) => ({
    color: isActive ? '#fff' : 'var(--text-secondary)',
    fontWeight: '500',
    textDecoration: 'none',
    borderBottom: isActive ? '2px solid var(--accent-orange)' : '2px solid transparent',
    paddingBottom: '4px',
    transition: 'all 0.2s ease'
  });

  return (
    <>
      <header className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', margin: '24px 0', position: 'sticky', top: '24px', zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          <div style={{ fontSize: '24px', fontWeight: '700', color: '#fff', letterSpacing: '1px' }}>
            <span className="text-orange">S</span>S
          </div>
          <nav style={{ display: 'flex', gap: '24px' }}>
            <NavLink to="/" style={navLinkStyle} end>Dashboard</NavLink>
            <NavLink to="/calendar" style={navLinkStyle}>Calendar</NavLink>
            <NavLink to="/courses" style={navLinkStyle}>Courses</NavLink>
          </nav>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button className="btn-outline" onClick={() => setIsExportOpen(true)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px' }}>
            <Download size={18} /> Export
          </button>
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Plus size={18} /> Add Schedule
          </button>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--glass-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--glass-border)', cursor: 'pointer' }}>
            <User size={20} color="#fff" />
          </div>
        </div>
      </header>
      {isExportOpen && <ExportModal onClose={() => setIsExportOpen(false)} />}
    </>
  );
};

export default Header;
