import React, { useState, useEffect } from 'react';
import './RightSidebar.css';

const RightSidebar = ({ config, onSaveConfig, isOpen, onClose }) => {
    const [formData, setFormData] = useState(config);
    const [isDirty, setIsDirty] = useState(false);

    useEffect(() => {
        setFormData(config);
    }, [config]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        // Handle nested parameters object
        if (name.startsWith('parameters.')) {
            const paramName = name.split('.')[1];
            const val = e.target.type === 'number' ? parseInt(value) : parseFloat(value);

            setFormData(prev => ({
                ...prev,
                parameters: {
                    ...prev.parameters,
                    [paramName]: val
                }
            }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
        setIsDirty(true);
    };

    const handleSave = (e) => {
        e.preventDefault();
        onSaveConfig(formData);
        setIsDirty(false);
    };

    return (
        <aside className={`right-sidebar ${!isOpen ? 'collapsed' : ''}`}>
            <div className="right-sidebar-header">
                <h3>Model Parameters</h3>
                <button className="close-btn" onClick={onClose} aria-label="Close sidebar">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>

            <div className="right-sidebar-content">
                <form onSubmit={handleSave}>
                    <div className="parameter-group">
                        <label htmlFor="rs-temperature">Temperature: {formData.parameters?.temperature ?? 0.7}</label>
                        <input
                            type="range"
                            id="rs-temperature"
                            name="parameters.temperature"
                            min="0"
                            max="2"
                            step="0.1"
                            value={formData.parameters?.temperature ?? 0.7}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="parameter-group">
                        <label htmlFor="rs-max_tokens">Max Tokens</label>
                        <input
                            type="number"
                            id="rs-max_tokens"
                            name="parameters.max_tokens"
                            value={formData.parameters?.max_tokens ?? 2048}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="parameter-group">
                        <label htmlFor="rs-top_p">Top P: {formData.parameters?.top_p ?? 1}</label>
                        <input
                            type="range"
                            id="rs-top_p"
                            name="parameters.top_p"
                            min="0"
                            max="1"
                            step="0.1"
                            value={formData.parameters?.top_p ?? 1}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="parameter-group">
                        <label htmlFor="rs-frequency_penalty">Frequency Penalty: {formData.parameters?.frequency_penalty ?? 0}</label>
                        <input
                            type="range"
                            id="rs-frequency_penalty"
                            name="parameters.frequency_penalty"
                            min="-2"
                            max="2"
                            step="0.1"
                            value={formData.parameters?.frequency_penalty ?? 0}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="parameter-group">
                        <label htmlFor="rs-presence_penalty">Presence Penalty: {formData.parameters?.presence_penalty ?? 0}</label>
                        <input
                            type="range"
                            id="rs-presence_penalty"
                            name="parameters.presence_penalty"
                            min="-2"
                            max="2"
                            step="0.1"
                            value={formData.parameters?.presence_penalty ?? 0}
                            onChange={handleChange}
                        />
                    </div>

                    {isDirty && (
                        <button type="submit" className="save-btn">
                            Save Changes
                        </button>
                    )}
                </form>
            </div>
        </aside>
    );
};

export default RightSidebar;
