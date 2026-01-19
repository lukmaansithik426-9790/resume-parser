import React, { useState, useRef, useEffect } from 'react';

const ChatWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hi! I'm your Resume AI assistant. I can answer questions about content, formatting, ATS, and more. Try asking about 'Fonts', 'Experience', or 'Length'!", sender: 'ai' }
    ]);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const userMsg = inputValue;
        setMessages(prev => [...prev, { text: userMsg, sender: 'user' }]);
        setInputValue("");
        setIsTyping(true);

        // Simulate AI response
        setTimeout(() => {
            const aiResponse = getAIResponse(userMsg);
            setMessages(prev => [...prev, { text: aiResponse, sender: 'ai' }]);
            setIsTyping(false);
        }, 800);
    };

    const getAIResponse = (input) => {
        const lowerInput = input.toLowerCase();

        // Massive Knowledge Base
        const responses = [
            // --- BASICS ---
            { keys: ['length', 'page', 'long'], text: "Keep it to 1 page if you have <10 years of experience. Go to 2 pages only if you have relevant senior-level experience. Never exceed 2 pages." },
            { keys: ['font', 'typeface', 'size'], text: "Use clean, sans-serif fonts like Arial, Calibri, Roboto, or Open Sans. Keep body text between 10-12pt and headers 14-16pt." },
            { keys: ['margin', 'spacing', 'border'], text: "Standard margins are 1 inch or 0.5 inches all around. Don't go smaller than 0.5 inches or printers might cut off text." },
            { keys: ['format', 'file', 'pdf', 'word', 'docx'], text: "Always submit as a PDF unless the job description specifically asks for Word. PDFs preserve your formatting exactly as you see it." },
            { keys: ['photo', 'picture', 'image', 'headshot'], text: "In the US/UK, do NOT include a photo (unless you're an actor/model). It introduces bias and can mess up ATS scanners. In Europe/Asia, check local norms." },

            // --- SECTIONS ---
            { keys: ['summary', 'profile', 'objective'], text: "Replace old 'Objectives' with a 'Professional Summary'. It's a 3-line pitch: Who you are, your top skills, and your biggest achievement." },
            { keys: ['experience', 'work', 'history', 'job'], text: "Use the STAR method (Situation, Task, Action, Result) for bullets. Don't just list duties; list ACHIEVEMENTS. Start with verbs like 'Created', 'Led', 'Saved'." },
            { keys: ['education', 'degree', 'college', 'university'], text: "List degree, major, university, and year (optional if >5 years ago). If you're a student, put Education at the top. If experienced, put it at the bottom." },
            { keys: ['skill', 'tool', 'tech', 'stack'], text: "Split skills into 'Technical' (Python, React) and 'Tools' (Jira, Figma). Don't use progress bars (e.g., '90% Java')—they mean nothing to recruiters." },
            { keys: ['project', 'portfolio'], text: "Projects are great for junior devs! List the project name, the tech stack used, and 1-2 bullets on what it does and the problem it solved." },
            { keys: ['certif', 'course', 'license'], text: "List relevant certifications (AWS, PMP, Google). Don't list generic online courses unless they resulted in a capstone project you can show." },

            // --- CONTENT DETAILS ---
            { keys: ['gap', 'break', 'unemployed'], text: "Explain gaps only if asked. To hide small gaps, use 'Year' format (e.g., '2020 - 2021') instead of 'Month Year'. Focus on upskilling during that time." },
            { keys: ['gpa', 'grade', 'score'], text: "Only list GPA if it's above 3.5 and you are a fresh graduate. Remove it once you have your first full-time role." },
            { keys: ['reference', 'referee'], text: "Don't include 'References available upon request'. It's outdated. Have a separate list ready to give when they ask." },
            { keys: ['hobby', 'interest'], text: "Hobbies are optional. Only include them if they show character/leadership (e.g., 'Captain of Sports Team') or are tech-related." },
            { keys: ['address', 'location', 'city'], text: "Don't put your full street address. Just 'City, State' (e.g., 'New York, NY') is sufficient for privacy and locality checks." },
            { keys: ['email', 'mail'], text: "Use a professional email: firstname.lastname@gmail.com. Avoid nicknames like 'coolguy123'." },
            { keys: ['linkedin', 'url', 'link'], text: "Customize your LinkedIn URL (linkedin.com/in/yourname). Make sure your profile matches your resume." },

            // --- STRATEGY ---
            { keys: ['ats', 'tracking', 'robot'], text: "For ATS: 1) No columns/tables. 2) Key section headers (Experience, Education). 3) Keywords from the Job Description. 4) No icons/graphics." },
            { keys: ['keyword', 'buzzword'], text: "Don't keyword stuff. Weave keywords naturally into your bullets. Look at the job description's 'Requirements' section for the words to use." },
            { keys: ['verb', 'action', 'word'], text: "Avoid weak verbs like 'Helped', 'Worked on', 'Responsible for'. Use strong ones: 'Architected', 'Deployed', 'Engineered', 'Optimized', 'Negotiated'." },
            { keys: ['number', 'metric', 'quantify'], text: "Quantify everything! 'Improved performance' -> 'Improved performance by 40%'. 'Managed a team' -> 'Managed a team of 12'." },
            { keys: ['cover', 'letter'], text: "Cover letters are less read now, but essential if asked. Keep it short (3 paragraphs). Hook them with *why* you fit the company mission specifically." },
            { keys: ['tailor', 'custom'], text: "Yes, tailor every resume. You don't need a rewrite, just tweak the Summary and the top 3 Skills to match the specific job description." }
        ];

        // Search logic
        for (const rule of responses) {
            if (rule.keys.some(k => lowerInput.includes(k))) {
                return rule.text;
            }
        }

        // Expanded Fallback
        const fallbacks = [
            "I'm not sure about that specific term. Try asking about 'Fonts', 'Skills', 'Experience', or 'ATS'.",
            "I can help with Resume Format, Content, or specific sections like Summary and Education. What do you need?",
            "That's a bit outside my resume training. Do you have a question about layout or keywords?",
            "To help you best, could you ask about a specific resume section (e.g., 'How to write a summary')?"
        ];
        return fallbacks[Math.floor(Math.random() * fallbacks.length)];
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') handleSend();
    };

    return (
        <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 1000, display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>

            {/* Chat Window */}
            {isOpen && (
                <div className="glass-panel" style={{
                    width: '350px',
                    height: '500px',
                    marginBottom: '1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    animation: 'fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    border: '1px solid var(--glass-highlight)',
                    backgroundColor: 'rgba(3, 0, 20, 0.95)' // Slightly darker for readability
                }}>
                    {/* Header */}
                    <div style={{
                        padding: '1rem',
                        borderBottom: '1px solid var(--glass-border)',
                        background: 'rgba(255, 255, 255, 0.05)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem'
                    }}>
                        <div style={{ fontSize: '1.5rem' }}>🤖</div>
                        <div>
                            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600 }}>Resume Assistant</h3>
                            <span style={{ fontSize: '0.75rem', color: '#10b981' }}>● Online</span>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '1.25rem' }}
                        >✕</button>
                    </div>

                    {/* Messages */}
                    <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {messages.map((msg, idx) => (
                            <div key={idx} style={{
                                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                                maxWidth: '80%',
                                padding: '0.75rem 1rem',
                                borderRadius: '12px',
                                background: msg.sender === 'user' ? 'var(--accent-primary)' : 'rgba(255, 255, 255, 0.1)',
                                color: 'white',
                                fontSize: '0.9rem',
                                lineHeight: '1.5',
                                boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                                borderBottomRightRadius: msg.sender === 'user' ? '2px' : '12px',
                                borderBottomLeftRadius: msg.sender === 'ai' ? '2px' : '12px'
                            }}>
                                {msg.text}
                            </div>
                        ))}
                        {isTyping && (
                            <div style={{ alignSelf: 'flex-start', padding: '0.5rem 1rem', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '12px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                AI is typing...
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div style={{ padding: '1rem', borderTop: '1px solid var(--glass-border)', display: 'flex', gap: '0.5rem' }}>
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Ask about resumes..."
                            style={{
                                flex: 1,
                                padding: '10px 14px',
                                borderRadius: '20px',
                                border: '1px solid var(--glass-border)',
                                background: 'rgba(0, 0, 0, 0.3)',
                                color: 'white',
                                fontSize: '0.9rem'
                            }}
                        />
                        <button
                            onClick={handleSend}
                            style={{
                                background: 'var(--accent-secondary)',
                                border: 'none',
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                color: 'white',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                transition: 'transform 0.2s'
                            }}
                            onMouseEnter={e => e.target.style.transform = 'scale(1.1)'}
                            onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                        >
                            ➤
                        </button>
                    </div>
                </div>
            )}

            {/* Floating Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: 'var(--aurora-gradient)',
                    backgroundSize: '200% 200%',
                    animation: 'aurora-move 4s ease infinite',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.8rem',
                    cursor: 'pointer',
                    boxShadow: '0 4px 20px rgba(168, 85, 247, 0.5)',
                    transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    zIndex: 1000
                }}
                onMouseEnter={e => e.target.style.transform = 'scale(1.1) rotate(5deg)'}
                onMouseLeave={e => e.target.style.transform = 'scale(1) rotate(0deg)'}
            >
                {isOpen ? '✕' : '💬'}
            </button>
        </div>
    );
};

export default ChatWidget;
