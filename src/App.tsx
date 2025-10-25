import React, { useState } from 'react';
import './App.css';

interface Message {
  id: string;
  to: string;
  message: string;
  status: string;
  timestamp: string;
  error?: string;
}

function App() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!phoneNumber.trim() || !message.trim()) {
      showNotification('error', 'Please fill in both phone number and message');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/send-sms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          to: phoneNumber.trim(),
          message: message.trim()
        })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        const newMessage: Message = {
          id: data.messageId,
          to: data.to,
          message: data.body,
          status: data.status,
          timestamp: data.timestamp
        };
        
        setMessages(prev => [newMessage, ...prev]);
        setPhoneNumber('');
        setMessage('');
        showNotification('success', 'SMS sent successfully!');
      } else {
        throw new Error(data.message || 'Failed to send SMS');
      }
    } catch (error: any) {
      const errorMessage: Message = {
        id: Date.now().toString(),
        to: phoneNumber,
        message: message,
        status: 'failed',
        timestamp: new Date().toISOString(),
        error: error.message
      };
      
      setMessages(prev => [errorMessage, ...prev]);
      showNotification('error', error.message || 'Failed to send SMS');
    } finally {
      setIsLoading(false);
    }
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sent':
      case 'delivered':
        return '#10b981';
      case 'failed':
        return '#ef4444';
      case 'queued':
        return '#f59e0b';
      default:
        return '#6b7280';
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Twilio SMS Demo</h1>
        <p>Send SMS messages using Twilio's Programmable Messaging API</p>
      </header>

      <main className="main">
        <div className="container">
          <div className="form-section">
            <form onSubmit={handleSubmit} className="sms-form">
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+1234567890"
                  disabled={isLoading}
                  required
                />
                <small>Include country code (e.g., +1 for US)</small>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Enter your message here..."
                  rows={4}
                  disabled={isLoading}
                  required
                />
                <small>{message.length}/160 characters</small>
              </div>

              <button 
                type="submit" 
                className="send-button"
                disabled={isLoading || !phoneNumber.trim() || !message.trim()}
              >
                {isLoading ? 'Sending...' : 'Send SMS'}
              </button>
            </form>
          </div>

          <div className="history-section">
            <h2>Message History</h2>
            {messages.length === 0 ? (
              <div className="empty-state">
                <p>No messages sent yet. Send your first SMS above!</p>
              </div>
            ) : (
              <div className="message-list">
                {messages.map((msg) => (
                  <div key={msg.id} className="message-item">
                    <div className="message-header">
                      <span className="phone-number">{msg.to}</span>
                      <span 
                        className="status"
                        style={{ color: getStatusColor(msg.status) }}
                      >
                        {msg.status}
                      </span>
                    </div>
                    <div className="message-content">{msg.message}</div>
                    <div className="message-footer">
                      <span className="timestamp">{formatTimestamp(msg.timestamp)}</span>
                      {msg.error && (
                        <span className="error">{msg.error}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {notification && (
        <div className={`notification ${notification.type}`}>
          {notification.message}
        </div>
      )}
    </div>
  );
}

export default App;
