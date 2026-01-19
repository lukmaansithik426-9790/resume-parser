import React, { useState } from 'react';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';
import ChatWidget from './components/ChatWidget';
import './index.css';

function App() {
  const [started, setStarted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app-container">
      {!started && (
        <nav className={`glass-panel ${scrolled ? 'nav-scrolled' : ''}`} style={{
          position: 'fixed',
          top: scrolled ? '0' : '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: scrolled ? '100%' : '90%',
          maxWidth: scrolled ? '100%' : '1200px',
          padding: scrolled ? '1rem 3rem' : '1rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 1000,
          borderRadius: scrolled ? '0' : '16px',
          borderTop: scrolled ? 'none' : '1px solid var(--glass-highlight)',
          background: scrolled ? 'rgba(3, 0, 20, 0.85)' : 'var(--glass-bg)',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          backdropFilter: 'blur(20px)',
          boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.5)' : 'var(--card-shadow)'
        }}>
          <div className="logo title-gradient" style={{ fontSize: '1.5rem' }}>ResumeAI</div>
          <div>
            <button className="btn-primary" onClick={() => setStarted(true)}>Get Started</button>
          </div>
        </nav>
      )}

      {/* Floating Chat Widget */}
      <ChatWidget />

      <div style={{ paddingTop: started ? '20px' : '100px' }}>
        {!started ? (
          <Hero onStart={() => setStarted(true)} />
        ) : (
          <Dashboard />
        )}
      </div>
    </div>
  );
}

export default App;
