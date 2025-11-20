import React, { useState, useEffect } from 'react';
import './Sidebar.css';

const Sidebar = ({ activeTab, onTabChange, savedSamples, onLoadSample, onDeleteSample }) => {
    const [isSamplesExpanded, setIsSamplesExpanded] = useState(true);

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <h2>AI Assistant</h2>
            </div>

            <div className="sidebar-nav">
                <button
                    className={`nav-item ${activeTab === 'chat' ? 'active' : ''}`}
                    onClick={() => onTabChange('chat')}
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                    Chat
                </button>
                <button
                    className={`nav-item ${activeTab === 'embeddings' ? 'active' : ''}`}
                    onClick={() => onTabChange('embeddings')}
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg>
                    Embeddings
                </button>
                <button
                    className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
                    onClick={() => onTabChange('settings')}
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                    Settings
                </button>
            </div>

            <div className="sidebar-content">
                {activeTab === 'chat' && (
                    <div className="sidebar-section">
                        <div
                            className="section-header"
                            onClick={() => setIsSamplesExpanded(!isSamplesExpanded)}
                        >
                            <span>Saved Samples</span>
                            <svg
                                className={`section-icon ${isSamplesExpanded ? 'expanded' : ''}`}
                                width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                            >
                                <polyline points="9 18 15 12 9 6"></polyline>
                            </svg>
                        </div>

                        {isSamplesExpanded && (
                            <div className="section-content">
                                {savedSamples && savedSamples.length > 0 ? (
                                    <ul className="samples-list">
                                        {savedSamples.map(sample => (
                                            <li key={sample.id} className="sample-item">
                                                <span className="sample-name" onClick={() => onLoadSample(sample)} title="Load Sample">
                                                    {sample.name}
                                                </span>
                                                <button
                                                    className="delete-btn"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        if (confirm('Delete this sample?')) onDeleteSample(sample.id);
                                                    }}
                                                    title="Delete Sample"
                                                >
                                                    ×
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <div className="no-samples">No saved samples</div>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>

            <div className="sidebar-footer">
                v1.0.0
            </div>
        </aside>
    );
};

export default Sidebar;
