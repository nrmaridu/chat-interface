import React, { useState, useEffect } from 'react';
import './SettingsView.css';

const SettingsView = ({ config, onSaveConfig }) => {
    const [formData, setFormData] = useState(config);
    const [isDirty, setIsDirty] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    useEffect(() => {
        setFormData(config);
    }, [config]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setIsDirty(true);
        setShowSuccess(false);
    };

    const handleSave = (e) => {
        e.preventDefault();
        onSaveConfig(formData);
        setIsDirty(false);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
    };

    return (
        <div className="settings-view">
            <h2>Gateway Settings</h2>
            <form className="settings-form" onSubmit={handleSave}>
                <div className="form-group">
                    <label htmlFor="baseUrl">Base URL</label>
                    <input
                        type="text"
                        id="baseUrl"
                        name="baseUrl"
                        value={formData.baseUrl}
                        onChange={handleChange}
                        placeholder="https://api.openai.com/v1"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="apiKey">API Key</label>
                    <input
                        type="password"
                        id="apiKey"
                        name="apiKey"
                        value={formData.apiKey}
                        onChange={handleChange}
                        placeholder="sk-..."
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="modelsEndpoint">Models Endpoint</label>
                    <input
                        type="text"
                        id="modelsEndpoint"
                        name="modelsEndpoint"
                        value={formData.modelsEndpoint}
                        onChange={handleChange}
                        placeholder="https://api.openai.com/v1/models"
                    />
                </div>

                <div className="settings-actions">
                    {isDirty && (
                        <button type="submit" className="btn-save">
                            Save Changes
                        </button>
                    )}
                </div>

                {showSuccess && (
                    <div className="success-message">
                        Settings saved successfully!
                    </div>
                )}
            </form>
        </div>
    );
};

export default SettingsView;
