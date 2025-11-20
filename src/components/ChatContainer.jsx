import React, { useState, useRef, useEffect } from 'react';
import MessageBubble from './MessageBubble';
import MessageInput from './MessageInput';
import './Chat.css';

const ChatContainer = ({ config, messages, setMessages, onSaveSample }) => {
    // Removed local messages state
    const [isLoading, setIsLoading] = useState(false);
    const [availableModels, setAvailableModels] = useState([]);
    const [selectedModel, setSelectedModel] = useState('');
    const [debugData, setDebugData] = useState(null);
    const [showDebug, setShowDebug] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, debugData, showDebug]); // Scroll when debug data expands too

    // Fetch models when endpoint is configured
    useEffect(() => {
        const fetchModels = async () => {
            if (!config.modelsEndpoint) return;

            try {
                const headers = {};
                if (config.apiKey) {
                    headers['Authorization'] = `Bearer ${config.apiKey}`;
                }

                const response = await fetch(config.modelsEndpoint, { headers });
                if (!response.ok) throw new Error('Failed to fetch models');

                const data = await response.json();
                // Simple heuristic to find the array of models. 
                // Adjust this based on the actual schema or add a schema config field.
                const modelsList = Array.isArray(data) ? data : (data.data || data.models || []);

                if (Array.isArray(modelsList)) {
                    // Assuming model objects have an 'id' field, or are strings
                    const modelIds = modelsList.map(m => typeof m === 'string' ? m : m.id);
                    setAvailableModels(modelIds);
                    if (modelIds.length > 0) {
                        setSelectedModel(modelIds[0]);
                    }
                }
            } catch (error) {
                console.error('Error fetching models:', error);
            }
        };

        fetchModels();
    }, [config.modelsEndpoint, config.apiKey]);

    const handleSendMessage = async (text) => {
        if (!text.trim()) return;

        const newUserMsg = { role: 'user', content: text };
        const updatedMessages = [...messages, newUserMsg];
        setMessages(updatedMessages);
        setIsLoading(true);
        setDebugData(null); // Reset debug data on new message

        const requestBody = {
            model: selectedModel,
            messages: updatedMessages,
            ...config.parameters
        };

        try {
            const response = await fetch(`${config.baseUrl}/chat/completions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${config.apiKey}`
                },
                body: JSON.stringify(requestBody)
            });

            const data = await response.json();

            // Always capture debug data, even on errors
            setDebugData({
                request: requestBody,
                response: data,
                error: !response.ok ? `HTTP ${response.status}` : null
            });

            if (!response.ok) {
                throw new Error(`API Error: ${response.status}`);
            }

            const assistantMsg = data.choices?.[0]?.message || { role: 'assistant', content: 'No response content' };
            setMessages([...updatedMessages, assistantMsg]);
        } catch (error) {
            console.error('Error sending message:', error);

            // If we don't have debug data yet (e.g., network error), create it
            if (!debugData) {
                setDebugData({
                    request: requestBody,
                    response: null,
                    error: error.message
                });
            }

            setMessages([...updatedMessages, { role: 'assistant', content: `Error: ${error.message}` }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="chat-container">
            {availableModels.length > 0 && (
                <div className="model-selector">
                    <select
                        value={selectedModel}
                        onChange={(e) => setSelectedModel(e.target.value)}
                        className="model-select"
                    >
                        {availableModels.map(model => (
                            <option key={model} value={model}>{model}</option>
                        ))}
                    </select>
                </div>
            )}
            <div className="messages-list">
                {messages.map((msg, index) => (
                    <MessageBubble key={index} message={msg} />
                ))}
                {isLoading && (
                    <div className="message-bubble ai">
                        <div className="typing-indicator">
                            <div className="typing-dot"></div>
                            <div className="typing-dot"></div>
                            <div className="typing-dot"></div>
                        </div>
                    </div>
                )}
                {!isLoading && messages.length > 0 && (
                    <div className="chat-actions">
                        <button className="action-btn" onClick={onSaveSample}>
                            Save Chat Sample
                        </button>
                        {debugData && (
                            <button
                                className="action-btn secondary"
                                onClick={() => setShowDebug(!showDebug)}
                            >
                                {showDebug ? 'Hide Raw Data' : 'View Raw Data'}
                            </button>
                        )}
                    </div>
                )}

                {showDebug && debugData && (
                    <div className="debug-panel">
                        <div className="debug-section">
                            <h4>Request</h4>
                            <pre>{JSON.stringify(debugData.request, null, 2)}</pre>
                        </div>
                        <div className="debug-section">
                            <h4>Response</h4>
                            <pre>{JSON.stringify(debugData.response, null, 2)}</pre>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>
            <MessageInput onSendMessage={handleSendMessage} disabled={isLoading} />
        </div>
    );
};

export default ChatContainer;
