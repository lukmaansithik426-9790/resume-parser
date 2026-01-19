import React from 'react';

const Hero = ({ onStart }) => {
    return (
        <>
            <div className="hero-section container" style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                padding: '4rem 2rem',
                minHeight: '90vh',
                justifyContent: 'center'
            }}>
                <h1 className="title-gradient" style={{ fontSize: '4.5rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>
                    Intelligent Resume Parser <br /> & Job Matcher
                </h1>
                <p style={{
                    fontSize: '1.25rem',
                    color: 'var(--text-secondary)',
                    maxWidth: '800px',
                    marginBottom: '3rem',
                    lineHeight: 1.6
                }}>
                    Leverage AI to automatically analyze resumes, extract key information, and rank candidates against job descriptions with precision.
                </p>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn-primary" style={{ fontSize: '1.1rem', padding: '16px 32px' }} onClick={onStart}>
                        Launch Dashboard
                    </button>
                    <a
                        href="#how-it-works"
                        style={{
                            background: 'transparent',
                            border: '1px solid var(--glass-border)',
                            color: 'var(--text-primary)',
                            padding: '16px 32px',
                            borderRadius: '12px',
                            fontSize: '1.1rem',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            textDecoration: 'none',
                            display: 'inline-block'
                        }}
                        onMouseOver={(e) => e.target.style.borderColor = 'var(--accent-secondary)'}
                        onMouseOut={(e) => e.target.style.borderColor = 'var(--glass-border)'}
                    >
                        Learn More
                    </a>
                </div>

                <div className="stats-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '2rem',
                    marginTop: '5rem',
                    width: '100%'
                }}>
                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <h3 style={{ color: 'var(--accent-secondary)', fontSize: '2.5rem', margin: 0 }}>98%</h3>
                        <p>Parsing Accuracy</p>
                    </div>
                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <h3 style={{ color: '#818cf8', fontSize: '2.5rem', margin: 0 }}>&lt; 1s</h3>
                        <p>Processing Time</p>
                    </div>
                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <h3 style={{ color: 'var(--accent-primary)', fontSize: '2.5rem', margin: 0 }}>AI</h3>
                        <p>Powered Ranking</p>
                    </div>
                </div>
            </div>

            {/* How It Works Section */}
            <div id="how-it-works" className="container" style={{ padding: '6rem 2rem', minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <h2 className="title-gradient" style={{ fontSize: '3rem', marginBottom: '4rem' }}>How It Works</h2>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '3rem', width: '100%' }}>
                    {[
                        { icon: '📂', title: '1. Upload', desc: 'Drag & drop resumes (PDF/DOCX). Our system securely processes files instantly.' },
                        { icon: '🧠', title: '2. Analyze', desc: 'Advanced AI extracts skills, experience, and keywords using NLP techniques.' },
                        { icon: '🎯', title: '3. Rank', desc: 'Get a scored list of candidates perfectly matched to your job description.' }
                    ].map((item, i) => (
                        <div key={i} className="glass-panel" style={{ padding: '3rem', textAlign: 'center', position: 'relative' }}>
                            <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>{item.icon}</div>
                            <h3 style={{ color: 'var(--text-primary)', fontSize: '1.5rem', marginBottom: '1rem' }}>{item.title}</h3>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default Hero;
