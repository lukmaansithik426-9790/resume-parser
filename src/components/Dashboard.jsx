import React, { useState } from 'react';

const Dashboard = () => {
    const [jobDescription, setJobDescription] = useState('');
    const [files, setFiles] = useState([]);
    const [uploadedPaths, setUploadedPaths] = useState([]);
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);
    const [loadingStep, setLoadingStep] = useState('');
    const [uploadStatus, setUploadStatus] = useState({}); // { filename: 'pending' | 'success' | 'error' }

    const handleFileUpload = async (e) => {
        const selectedFiles = Array.from(e.target.files);
        setFiles(selectedFiles);

        // Initialize status
        const initialStatus = {};
        selectedFiles.forEach(f => initialStatus[f.name] = 'pending');
        setUploadStatus(initialStatus);

        // Upload files to backend immediately
        const paths = [];
        const newStatus = { ...initialStatus };

        for (const file of selectedFiles) {
            const formData = new FormData();
            formData.append('file', file);

            try {
                const response = await fetch('http://localhost:8000/upload', {
                    method: 'POST',
                    body: formData,
                });
                const data = await response.json();

                if (data.file_path) {
                    paths.push(data.file_path);
                    newStatus[file.name] = 'success';
                } else {
                    newStatus[file.name] = 'error';
                }
            } catch (error) {
                console.error('Upload failed:', error);
                newStatus[file.name] = 'error';
            }
        }
        setUploadStatus(newStatus);
        setUploadedPaths(paths);
    };

    const handleMatch = async () => {
        setLoading(true);
        setResults(null);
        setLoadingStep('Analyzing resumes...');

        try {
            const response = await fetch('http://localhost:8000/match', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    description: jobDescription,
                    resume_files: uploadedPaths,
                }),
            });

            if (!response.ok) {
                throw new Error('Matching failed');
            }

            const data = await response.json();
            setResults(data);
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred during analysis.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="dashboard container">
            {/* Backend Status Banner */}
            <div style={{
                background: 'rgba(6, 182, 212, 0.1)',
                border: '1px solid rgba(6, 182, 212, 0.2)',
                color: '#22d3ee',
                padding: '1rem',
                borderRadius: '16px',
                marginBottom: '3rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                backdropFilter: 'blur(8px)'
            }}>
                <span style={{ fontSize: '1.2rem' }}>🚀</span>
                <strong>System Active:</strong>
                <span>Connected to Python Backend AI Engine.</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(350px, 1fr) 1.5fr', gap: '3rem' }}>
                {/* Left Column: Inputs */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>

                    <div className="glass-panel" style={{ padding: '2.5rem' }}>
                        <h2 className="title-gradient" style={{ marginTop: 0, marginBottom: '1.5rem' }}>1. Job Description</h2>
                        <textarea
                            placeholder="Paste the job description here..."
                            value={jobDescription}
                            onChange={(e) => setJobDescription(e.target.value)}
                            style={{
                                width: '100%',
                                height: '250px',
                                padding: '1.5rem', /* FIXED PADDING HERE */
                                fontSize: '1rem',
                                resize: 'none',
                                lineHeight: '1.6',
                                boxSizing: 'border-box'
                            }}
                        />
                    </div>

                    <div className="glass-panel" style={{ padding: '2.5rem' }}>
                        <h2 className="title-gradient" style={{ marginTop: 0, marginBottom: '1.5rem' }}>2. Upload Resumes</h2>
                        <div style={{
                            border: '2px dashed var(--glass-border)',
                            borderRadius: '16px',
                            padding: '3rem 2rem',
                            textAlign: 'center',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            background: files.length > 0 ? 'rgba(168, 85, 247, 0.05)' : 'transparent'
                        }}
                            onClick={() => document.getElementById('file-input').click()}
                            onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--accent-secondary)'}
                            onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--glass-border)'}
                        >
                            <input
                                type="file"
                                id="file-input"
                                multiple
                                accept=".pdf,.docx"
                                onChange={handleFileUpload}
                                style={{ display: 'none' }}
                            />
                            <div style={{ fontSize: '3.5rem', marginBottom: '1.5rem', filter: 'drop-shadow(0 0 10px rgba(168,85,247,0.5))' }}>📄</div>
                            <p style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600 }}>
                                {files.length > 0 ? `${files.length} files selected` : 'Click to Upload Resumes'}
                            </p>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.75rem' }}>
                                Supports PDF & DOCX formats
                            </p>
                        </div>
                        {files.length > 0 && (
                            <div style={{ marginTop: '2rem', maxHeight: '180px', overflowY: 'auto' }}>
                                {files.map((f, i) => (
                                    <div key={i} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.75rem',
                                        padding: '0.75rem 1rem',
                                        borderBottom: '1px solid var(--glass-border)',
                                        justifyContent: 'space-between',
                                        background: 'rgba(255,255,255,0.02)',
                                        borderRadius: '8px',
                                        marginBottom: '0.5rem'
                                    }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                            <span style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>{f.name}</span>
                                        </div>
                                        <div>
                                            {uploadStatus[f.name] === 'success' && <span style={{ color: '#4ade80', fontWeight: 'bold' }}>✓</span>}
                                            {uploadStatus[f.name] === 'error' && <span style={{ color: '#ef4444' }}>⚠️</span>}
                                            {uploadStatus[f.name] === 'pending' && <span style={{ color: '#fbbf24' }}>⏳</span>}
                                            {!uploadStatus[f.name] && <span style={{ color: '#fbbf24' }}>⏳</span>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <button
                        className="btn-primary"
                        onClick={handleMatch}
                        disabled={!jobDescription || uploadedPaths.length === 0 || loading}
                        style={{
                            width: '100%',
                            fontSize: '1.1rem',
                            padding: '1.25rem',
                            opacity: (!jobDescription || uploadedPaths.length === 0 || loading) ? 0.7 : 1,
                        }}
                    >
                        {loading ? 'Processing...' : 'Match & Rank Candidates'}
                    </button>

                </div>

                {/* Right Column: Results */}
                <div className="glass-panel" style={{ padding: '2.5rem', minHeight: '700px', display: 'flex', flexDirection: 'column' }}>
                    <h2 className="title-gradient" style={{ marginTop: 0 }}>3. Ranking Results</h2>

                    {!results && !loading && (
                        <div style={{
                            flex: 1,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--text-secondary)',
                            textAlign: 'center',
                            opacity: 0.6
                        }}>
                            <div style={{ fontSize: '6rem', marginBottom: '2rem', filter: 'grayscale(1) opacity(0.5)' }}>📊</div>
                            <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>Upload resumes and a job description <br />to see AI-powered ranking scores.</p>
                        </div>
                    )}

                    {loading && (
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                            <div className="loader" style={{
                                width: '80px',
                                height: '80px',
                                border: '4px solid rgba(255,255,255,0.05)',
                                borderTop: '4px solid var(--accent-secondary)',
                                borderRadius: '50%',
                                animation: 'spin 1s linear infinite',
                                marginBottom: '2rem',
                                boxShadow: '0 0 20px rgba(6,182,212,0.3)'
                            }}></div>
                            <div style={{ fontSize: '1.2rem', color: 'var(--accent-secondary)', fontWeight: 600, letterSpacing: '0.5px' }}>
                                {loadingStep}
                            </div>
                        </div>
                    )}

                    {results && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', animation: 'fadeIn 0.6s ease' }}>
                            {results.map((res, idx) => (
                                <div key={idx} style={{
                                    background: 'rgba(255,255,255,0.03)',
                                    padding: '2rem',
                                    borderRadius: '16px',
                                    border: '1px solid var(--glass-border)',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    transition: 'transform 0.2s',
                                    boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
                                }}
                                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                                >
                                    {/* Progress bar background */}
                                    <div style={{
                                        position: 'absolute',
                                        bottom: 0,
                                        left: 0,
                                        height: '4px',
                                        width: `${res.score}%`,
                                        background: idx === 0 ? '#4ade80' : 'var(--aurora-gradient)',
                                        opacity: 1,
                                        boxShadow: '0 0 10px currentColor'
                                    }}></div>

                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                                        <div>
                                            <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.4rem', fontWeight: 600 }}>{res.name}</h3>
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                                                {res.skills.map(s => (
                                                    <span key={s} style={{
                                                        background: 'rgba(6, 182, 212, 0.1)',
                                                        border: '1px solid rgba(6, 182, 212, 0.3)',
                                                        padding: '4px 12px',
                                                        borderRadius: '20px',
                                                        fontSize: '0.85rem',
                                                        color: '#22d3ee',
                                                        fontWeight: 500
                                                    }}>{s}</span>
                                                ))}
                                            </div>

                                            {/* Suggestions Section */}
                                            {res.suggestions && res.suggestions.length > 0 && (
                                                <div style={{ marginTop: '1.5rem', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '12px' }}>
                                                    <h4 style={{ margin: '0 0 0.75rem 0', fontSize: '1rem', color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span>💡</span> Suggestions for Improvement:</h4>
                                                    <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.9rem', color: 'rgba(255,255,255,0.9)', lineHeight: '1.5' }}>
                                                        {res.suggestions.map((suggestion, i) => (
                                                            <li key={i} style={{ marginBottom: '0.5rem' }}>{suggestion}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{
                                                fontSize: '3rem',
                                                fontWeight: '800',
                                                color: idx === 0 ? '#4ade80' : 'white',
                                                lineHeight: 1,
                                                textShadow: idx === 0 ? '0 0 20px rgba(74,222,128,0.4)' : 'none'
                                            }}>{res.score}%</div>
                                            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>Match Score</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
