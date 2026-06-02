import React from 'react';
import { Smile, Brain, Check, Zap, Play, Folder, Plus, ChevronRight } from 'lucide-react';

const MySpace = () => {
  const focusAreas = [
    {
      title: 'Hard focus',
      status: 'Cards need attention',
      color: '#ef4444',
      bgColor: 'rgba(239, 68, 68, 0.05)',
      icon: <Brain className="w-5 h-5 text-red-500" />
    },
    {
      title: 'Easy progress',
      status: 'Keep it going',
      color: '#10b981',
      bgColor: 'rgba(16, 185, 129, 0.05)',
      icon: <Check className="w-5 h-5 text-emerald-500" />
    },
    {
      title: 'Medium practice',
      status: 'Good to review',
      color: '#f59e0b',
      bgColor: 'rgba(245, 158, 11, 0.05)',
      icon: <Zap className="w-5 h-5 text-amber-500" />
    },
    {
      title: 'Skipped for now',
      status: 'Come back later',
      color: '#3b82f6',
      bgColor: 'rgba(59, 130, 246, 0.05)',
      icon: <Play className="w-5 h-5 text-blue-500" />
    }
  ];

  return (
    <div className="page-container bg-myspace">
      <h1 className="page-heading">MY SPACE PAGE</h1>
      <p className="page-subtitle">Your Personal Revision Space & Progress Tracker</p>
      
      <div className="page-content-wrapper">
        {/* Good Morning Greeting Card resembling Screenshot 2 */}
        <div style={{
          background: '#ffffff',
          borderRadius: '28px',
          padding: '1.75rem',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.04)',
          border: '1px solid rgba(226, 232, 240, 0.8)',
          width: '100%',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: '#f3e8ff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Smile className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: '700', color: '#0f172a' }}>
                Good morning, Nitish
              </h3>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '2rem', marginBottom: '20px' }}>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Swipes</div>
              <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--purple-600)' }}>6</div>
            </div>
            <div style={{ borderLeft: '1px solid #e2e8f0' }}></div>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Scrolls</div>
              <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--purple-600)' }}>65</div>
            </div>
          </div>

          <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '20px' }}>Let's keep the flow going.</p>

          <button style={{
            background: 'var(--purple-600)',
            color: '#ffffff',
            border: 'none',
            borderRadius: '20px',
            padding: '12px 24px',
            fontSize: '0.95rem',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'background var(--transition-fast)'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'var(--purple-700)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'var(--purple-600)'}
          >
            <span>Continue Revising</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Focus Areas Section */}
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: '800', color: '#0f172a', marginBottom: '1rem' }}>
            Focus areas
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {focusAreas.map((area, i) => (
              <div key={i} style={{
                background: '#ffffff',
                border: `1.5px solid ${area.bgColor}`,
                borderRadius: '24px',
                padding: '1.25rem',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.01)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                transition: 'transform var(--transition-fast)'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '12px',
                  backgroundColor: area.bgColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {area.icon}
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#0f172a', marginBottom: '2px' }}>{area.title}</h4>
                  <p style={{ fontSize: '0.8rem', color: area.color, fontWeight: '600' }}>{area.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Playlists Section */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Folder className="w-5 h-5 text-purple-600" />
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: '800', color: '#0f172a' }}>Playlists</h3>
            </div>
            <button style={{
              background: 'rgba(124, 58, 237, 0.06)',
              color: 'var(--purple-600)',
              border: 'none',
              borderRadius: '20px',
              padding: '6px 14px',
              fontSize: '0.8rem',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              <Plus className="w-3.5 h-3.5" />
              <span>New playlist</span>
            </button>
          </div>
          
          <div className="demo-card" style={{ justifyContent: 'center', padding: '2rem', borderStyle: 'dashed', borderColor: '#cbd5e1' }}>
            <p style={{ color: '#64748b', fontSize: '0.9rem' }}>No Playlists Yet</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MySpace;
