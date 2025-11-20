import React, { useState, useEffect } from 'react';
import './App.css';
import ChatContainer from './components/ChatContainer';
import Sidebar from './components/Sidebar';
import RightSidebar from './components/RightSidebar';

import SettingsView from './components/SettingsView';
import EmbeddingsContainer from './components/EmbeddingsContainer';

function App() {
  const [config, setConfig] = useState(() => {
    const savedConfig = localStorage.getItem('chat-llm-config');
    return savedConfig ? JSON.parse(savedConfig) : {
      baseUrl: '',
      apiKey: '',
      modelsEndpoint: '',
      parameters: {
        temperature: 0.7,
        max_tokens: 2048,
        top_p: 1,
        frequency_penalty: 0,
        presence_penalty: 0
      }
    };
  });

  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! How can I help you today?' }
  ]);

  const [savedSamples, setSavedSamples] = useState(() => {
    const saved = localStorage.getItem('chat-llm-samples');
    return saved ? JSON.parse(saved) : [];
  });

  const [isRightSidebarOpen, setIsRightSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('chat');

  const handleSaveConfig = (newConfig) => {
    setConfig(newConfig);
    localStorage.setItem('chat-llm-config', JSON.stringify(newConfig));
  };

  const handleSaveSample = () => {
    const name = prompt('Enter a name for this chat sample:');
    if (!name) return;

    const newSample = {
      id: Date.now().toString(),
      name,
      messages,
      parameters: config.parameters
    };

    const updatedSamples = [...savedSamples, newSample];
    setSavedSamples(updatedSamples);
    localStorage.setItem('chat-llm-samples', JSON.stringify(updatedSamples));
  };

  const handleLoadSample = (sample) => {
    setMessages(sample.messages);
    setConfig(prev => ({
      ...prev,
      parameters: sample.parameters
    }));
    // Also save the loaded config to persistence so it sticks
    const newConfig = { ...config, parameters: sample.parameters };
    localStorage.setItem('chat-llm-config', JSON.stringify(newConfig));
    setActiveTab('chat'); // Switch to chat tab when loading
  };

  const handleDeleteSample = (sampleId) => {
    const updatedSamples = savedSamples.filter(s => s.id !== sampleId);
    setSavedSamples(updatedSamples);
    localStorage.setItem('chat-llm-samples', JSON.stringify(updatedSamples));
  };

  return (
    <div className="app-container">
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        savedSamples={savedSamples}
        onLoadSample={handleLoadSample}
        onDeleteSample={handleDeleteSample}
      />
      <main className="chat-layout">
        {activeTab === 'chat' && (
          <>
            <header className="header">
              <h1>Chat</h1>
              <button
                className="icon-btn"
                onClick={() => setIsRightSidebarOpen(!isRightSidebarOpen)}
                title="Toggle Model Parameters"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="15" y1="3" x2="15" y2="21"></line>
                </svg>
              </button>
            </header>
            <ChatContainer
              config={config}
              messages={messages}
              setMessages={setMessages}
              onSaveSample={handleSaveSample}
            />
          </>
        )}

        {activeTab === 'embeddings' && (
          <>
            <header className="header">
              <h1>Embeddings</h1>
            </header>
            <EmbeddingsContainer config={config} />
          </>
        )}

        {activeTab === 'settings' && (
          <>
            <header className="header">
              <h1>Settings</h1>
            </header>
            <SettingsView config={config} onSaveConfig={handleSaveConfig} />
          </>
        )}
      </main>

      {activeTab === 'chat' && (
        <RightSidebar
          config={config}
          onSaveConfig={handleSaveConfig}
          isOpen={isRightSidebarOpen}
          onClose={() => setIsRightSidebarOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
