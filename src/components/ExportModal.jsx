import React, { useState } from 'react';
import { FileText, Image as ImageIcon, Link2, X, CheckCircle2, Loader2 } from 'lucide-react';

const ExportModal = ({ onClose }) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleExport = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <div className="animate-fade-in" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(5, 11, 20, 0.8)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div className="glass-panel animate-slide-up" style={{ width: '400px', padding: '24px', position: 'relative' }}>
        <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', position: 'absolute', top: '16px', right: '16px' }}>
          <X size={20} />
        </button>
        
        <h2 style={{ marginBottom: '8px', fontSize: '20px' }}>Export Schedule</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '14px' }}>Choose your preferred format to export.</p>
        
        {!success ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
            <button className="glass-card" onClick={handleExport} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', border: '1px solid var(--glass-border)', borderRadius: '12px', color: '#fff', textAlign: 'left' }}>
              <div style={{ background: 'rgba(255,106,0,0.1)', padding: '10px', borderRadius: '8px' }}>
                <FileText className="text-orange" size={20} />
              </div>
              <div>
                <div style={{ fontWeight: '500' }}>Export as PDF</div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Best for printing</div>
              </div>
            </button>
            <button className="glass-card" onClick={handleExport} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', border: '1px solid var(--glass-border)', borderRadius: '12px', color: '#fff', textAlign: 'left' }}>
              <div style={{ background: 'rgba(255,106,0,0.1)', padding: '10px', borderRadius: '8px' }}>
                <ImageIcon className="text-orange" size={20} />
              </div>
              <div>
                <div style={{ fontWeight: '500' }}>Export as Image</div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>PNG high resolution</div>
              </div>
            </button>
            <button className="glass-card" onClick={handleExport} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', border: '1px solid var(--glass-border)', borderRadius: '12px', color: '#fff', textAlign: 'left' }}>
              <div style={{ background: 'rgba(255,106,0,0.1)', padding: '10px', borderRadius: '8px' }}>
                <Link2 className="text-orange" size={20} />
              </div>
              <div>
                <div style={{ fontWeight: '500' }}>Share Link</div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Public read-only link</div>
              </div>
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px 0', gap: '16px' }}>
            <CheckCircle2 color="#10b981" size={48} />
            <div style={{ fontSize: '18px', fontWeight: '500', color: '#fff' }}>Export Successful!</div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', textAlign: 'center' }}>Downloading file...</p>
          </div>
        )}

        {loading && (
          <div style={{ position: 'absolute', bottom: '0', left: '0', height: '4px', background: 'var(--accent-orange)', width: '100%', borderBottomLeftRadius: '16px', borderBottomRightRadius: '16px', animation: 'slideRight 1.5s ease' }}></div>
        )}
      </div>
      <style>{`
        @keyframes slideRight {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default ExportModal;
