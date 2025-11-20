import React, { useState, useEffect } from 'react';
import './Embeddings.css';

const EmbeddingsContainer = ({ config }) => {
    const [input, setInput] = useState('');
    const [model, setModel] = useState('text-embedding-ada-002');
    const [output, setOutput] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [availableModels, setAvailableModels] = useState([]);

    // Reuse model fetching logic or pass it down? 
    // For now, let's fetch separately or assume the same endpoint works.
    // Often embedding models are different, but we can list all.
    useEffect(() => {
        const fetchModels = async () => {
            if (!config.modelsEndpoint) return;
            try {
                const headers = {};
                if (config.apiKey) headers['Authorization'] = `Bearer ${config.apiKey}`;
                const response = await fetch(config.modelsEndpoint, { headers });
                if (response.ok) {
                    const data = await response.json();
                    const modelsList = Array.isArray(data) ? data : (data.data || data.models || []);
                    if (Array.isArray(modelsList)) {
                        const modelIds = modelsList.map(m => typeof m === 'string' ? m : m.id);
                        setAvailableModels(modelIds);
                        // Try to find a default embedding model
                        const embeddingModel = modelIds.find(m => m.includes('embedding'));
                        if (embeddingModel) setModel(embeddingModel);
                    }
                }
            } catch (e) {
                console.error("Failed to fetch models", e);
            }
        };
        fetchModels();
    }, [config.modelsEndpoint, config.apiKey]);

    const handleGenerate = async () => {
        if (!input.trim()) return;
        setIsLoading(true);
        setError(null);
        setOutput(null);

        try {
            const response = await fetch(`${config.baseUrl}/embeddings`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${config.apiKey}`
                },
                body: JSON.stringify({
                    input,
                    model
                })
            });

            if (!response.ok) {
                throw new Error(`Request failed: ${response.status}`);
            }

            const data = await response.json();
            setOutput(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="embeddings-container">
            <div className="embeddings-input-section">
                <h2>Generate Embeddings</h2>
                <textarea
                    className="embeddings-input"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Enter text to generate embeddings..."
                />
                <div className="embeddings-controls">
                    <select
                        className="model-select"
                        value={model}
                        onChange={(e) => setModel(e.target.value)}
                    >
                        {availableModels.length > 0 ? (
                            availableModels.map(m => <option key={m} value={m}>{m}</option>)
                        ) : (
                            <option value="text-embedding-ada-002">text-embedding-ada-002</option>
                        )}
                    </select>
                    <button
                        className="btn-generate"
                        onClick={handleGenerate}
                        disabled={isLoading || !input.trim()}
                    >
                        {isLoading ? 'Generating...' : 'Generate'}
                    </button>
                </div>
            </div>

            {error && (
                <div className="error-message" style={{ color: '#ef4444' }}>
                    Error: {error}
                </div>
            )}

            {output && (
                <div className="embeddings-output-section">
                    <div className="usage-stats">
                        <span>Tokens: {output.usage?.total_tokens || 0}</span>
                        <span>Dimensions: {output.data?.[0]?.embedding?.length || 0}</span>
                    </div>
                    <div className="embeddings-output">
                        <pre>{JSON.stringify(output, null, 2)}</pre>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EmbeddingsContainer;
