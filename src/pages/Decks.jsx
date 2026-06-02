import React from 'react';
import { Target, Layers, Play, CheckCircle } from 'lucide-react';

const Decks = () => {
  return (
    <div className="page-container bg-decks">
      <h1 className="page-heading">DECKS PAGE</h1>
      <p className="page-subtitle">Concept Review & Dynamic Problem Sets</p>
      
      <div className="page-content-wrapper">
        {/* Main Problem Card resembling Screenshot 1 */}
        <div style={{
          background: '#ffffff',
          borderRadius: '28px',
          padding: '2rem',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.04)',
          border: '1px solid rgba(226, 232, 240, 0.8)',
          width: '100%'
        }}>
          {/* Header Row */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
            <span style={{
              background: '#f1f5f9',
              color: '#475569',
              fontSize: '0.75rem',
              fontWeight: '700',
              padding: '6px 12px',
              borderRadius: '20px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              Binary Search
            </span>
            <span style={{
              background: '#ecfdf5',
              color: '#059669',
              fontSize: '0.75rem',
              fontWeight: '700',
              padding: '6px 12px',
              borderRadius: '20px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              Easy
            </span>
          </div>

          <div style={{
            fontSize: '0.85rem',
            color: '#64748b',
            marginBottom: '8px',
            fontFamily: 'monospace'
          }}>
            O(N * LOG M) / O(1)
          </div>

          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.75rem',
            fontWeight: '800',
            color: '#0f172a',
            lineHeight: '1.2',
            marginBottom: '20px'
          }}>
            Nth Root of an Integer
          </h2>

          {/* Description Container */}
          <div style={{
            background: '#f0f9ff',
            border: '1px solid #bae6fd',
            borderRadius: '20px',
            padding: '1.25rem',
            display: 'flex',
            gap: '12px',
            alignItems: 'flex-start',
            marginBottom: '24px'
          }}>
            <Target className="w-5 h-5 text-sky-600" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <h4 style={{ fontWeight: '700', fontSize: '0.95rem', color: '#0369a1', marginBottom: '4px' }}>
                Nth Root of an Integer
              </h4>
              <p style={{ fontSize: '0.9rem', color: '#334155', lineHeight: '1.4' }}>
                Calculate the integer N-th root of M. If no such integer exists, return -1.
              </p>
            </div>
          </div>

          {/* Practice Action */}
          <button style={{
            width: '100%',
            background: 'var(--purple-600)',
            color: '#ffffff',
            border: 'none',
            borderRadius: '20px',
            padding: '12px 24px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: 'background var(--transition-fast)'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'var(--purple-700)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'var(--purple-600)'}
          >
            <Play className="w-4 h-4 fill-current" />
            <span>12 SLIDES &gt;</span>
          </button>
        </div>

        {/* Mini Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="demo-card">
            <div className="card-info">
              <div className="card-icon-container" style={{ backgroundColor: 'rgba(124, 58, 237, 0.1)' }}>
                <Layers className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h4 className="card-title" style={{ fontSize: '1rem' }}>Total Decks</h4>
                <p className="card-desc">24 Active</p>
              </div>
            </div>
          </div>
          <div className="demo-card">
            <div className="card-info">
              <div className="card-icon-container" style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)' }}>
                <CheckCircle className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h4 className="card-title" style={{ fontSize: '1rem' }}>Completed</h4>
                <p className="card-desc">18 Solved</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Decks;
