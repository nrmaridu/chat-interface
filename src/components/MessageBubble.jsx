import React from 'react';
import './Chat.css';

const MessageBubble = ({ message }) => {
    const isUser = message.role === 'user';

    return (
        <div className={`message-bubble ${isUser ? 'user' : 'ai'}`}>
            <div className="message-sender">{isUser ? 'You' : 'AI Assistant'}</div>
            <div className="message-content">
                {message.content}
            </div>
        </div>
    );
};

export default MessageBubble;
