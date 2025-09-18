import React, { useState, useEffect, useRef } from 'react';

const DonationChatbot = () => {
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { type: 'bot', content: 'I am Grok, your donation assistant. How can I help you today?' }
  ]);
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [theme, setTheme] = useState('blue'); // blue, green, purple
  const [fontSize, setFontSize] = useState('medium'); // small, medium, large
  const [showOptions, setShowOptions] = useState(false);
  const chatEndRef = useRef(null);
  
  // Predefined quick replies
  const quickReplies = [
    "How can I donate?",
    "What projects need funding?",
    "Monthly donation options",
    "Tax benefits"
  ];

  // Theme color sets
  const themes = {
    blue: {
      primary: 'linear-gradient(135deg, #007bff, #00c6ff)',
      secondary: '#e0f0ff',
      text: '#2e7d32'
    },
    green: {
      primary: 'linear-gradient(135deg, #28a745, #5ddb72)',
      secondary: '#e0f7e0',
      text: '#1b5e20'
    },
    purple: {
      primary: 'linear-gradient(135deg, #6f42c1, #a66eff)',
      secondary: '#f0e7ff',
      text: '#4a148c'
    }
  };

  // Font size options
  const fontSizes = {
    small: {
      message: '13px',
      heading: '16px',
      button: '13px'
    },
    medium: {
      message: '14px',
      heading: '18px',
      button: '14px'
    },
    large: {
      message: '16px',
      heading: '20px',
      button: '15px'
    }
  };

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatHistory]);

  const handleSend = async () => {
    if (!message.trim()) return;
    
    // Add user message to chat
    setChatHistory([...chatHistory, { type: 'user', content: message }]);
    
    // Show typing indicator
    setIsTyping(true);
    
    try {
      // Simulate API call (replace with actual API call)
      setTimeout(async () => {
        try {
          const res = await fetch('http://localhost:5000/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message }),
          }).catch(() => {
            // Fallback for demo purposes if API is not available
            return {
              ok: false,
              status: 500
            };
          });

          if (!res || !res.ok) {
            // For demo, provide a fallback response
            handleBotResponse("Thanks for your message! While I'm currently in demo mode, our team would normally respond to your query about: " + message);
          } else {
            const data = await res.json();
            handleBotResponse(data.reply);
          }
        } catch (err) {
          console.error('Chatbot error:', err);
          handleBotResponse("I'm having trouble connecting to the server. Please try again later.");
        } finally {
          setIsTyping(false);
        }
      }, 1000); // Simulate network delay
    } catch (err) {
      console.error('Error in handleSend:', err);
      setIsTyping(false);
    }
    
    setMessage('');
  };

  const handleBotResponse = (response) => {
    setChatHistory(prev => [...prev, { type: 'bot', content: response }]);
  };

  const handleQuickReply = (reply) => {
    setMessage(reply);
    // Small delay to show the selected quick reply in the input before sending
    setTimeout(() => {
      handleSend();
    }, 100);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setShowOptions(false); // Close options when opening chat
    }
  };

  const toggleOptions = (e) => {
    e.stopPropagation();
    setShowOptions(!showOptions);
  };

  const clearChat = () => {
    setChatHistory([
      { type: 'bot', content: 'Chat history cleared. How can I help you today?' }
    ]);
    setShowOptions(false);
  };

  const downloadChatHistory = () => {
    const text = chatHistory
      .map(msg => `${msg.type === 'user' ? 'You' : 'Bot'}: ${msg.content}`)
      .join('\n\n');
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'donation-chat-history.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setShowOptions(false);
  };

  const formatTimestamp = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      {/* Chat Icon */}
      <div
        onClick={toggleChat}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          width: '60px',
          height: '60px',
          background: themes[theme].primary,
          color: 'white',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '28px',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(0, 123, 255, 0.3)',
          zIndex: 1000,
          animation: isOpen ? 'none' : 'pulse 2s infinite',
          transition: 'transform 0.3s ease',
        }}
        onMouseOver={(e) => (e.target.style.transform = 'scale(1.1)')}
        onMouseOut={(e) => (e.target.style.transform = 'scale(1)')}
      >
        {isOpen ? '✕' : '💬'}
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            bottom: '90px',
            right: '20px',
            width: '340px',
            height: '500px', // Fixed height
            background: '#ffffff',
            borderRadius: '15px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
            zIndex: 1000,
            animation: 'slideIn 0.3s ease-out',
            overflow: 'hidden',
            border: '1px solid rgba(0, 123, 255, 0.2)',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          {/* Internal CSS for animations */}
          <style>
            {`
              @keyframes slideIn {
                from {
                  transform: translateY(20%);
                  opacity: 0;
                }
                to {
                  transform: translateY(0);
                  opacity: 1;
                }
              }
              @keyframes pulse {
                0% {
                  transform: scale(1);
                  box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3);
                }
                50% {
                  transform: scale(1.05);
                  box-shadow: 0 6px 16px rgba(0, 123, 255, 0.4);
                }
                100% {
                  transform: scale(1);
                  box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3);
                }
              }
              @keyframes blink {
                0% { opacity: 0.4; }
                50% { opacity: 1; }
                100% { opacity: 0.4; }
              }
              .typing-indicator {
                display: flex;
                align-items: center;
                padding: 12px 15px;
                animation: slideIn 0.3s ease-out;
              }
              .typing-indicator span {
                height: 8px;
                width: 8px;
                background-color: #999;
                border-radius: 50%;
                display: inline-block;
                margin-right: 5px;
                animation: blink 1.5s infinite;
              }
              .typing-indicator span:nth-child(2) {
                animation-delay: 0.2s;
              }
              .typing-indicator span:nth-child(3) {
                animation-delay: 0.4s;
                margin-right: 0;
              }
              .message {
                max-width: 85%;
                padding: 10px 15px;
                margin: 5px 0;
                border-radius: 16px;
                line-height: 1.4;
                position: relative;
                transition: all 0.3s ease-in-out;
                word-wrap: break-word;
              }
              .message.user {
                background-color: ${themes[theme].primary};
                color: white;
                align-self: flex-end;
                border-bottom-right-radius: 4px;
              }
              .message.bot {
                background-color: ${themes[theme].secondary};
                color: ${themes[theme].text};
                align-self: flex-start;
                border-bottom-left-radius: 4px;
              }
              .quick-reply {
                background-color: #f0f0f0;
                padding: 8px 15px;
                border-radius: 16px;
                margin-right: 8px;
                margin-bottom: 8px;
                display: inline-block;
                cursor: pointer;
                transition: all 0.2s ease;
                white-space: nowrap;
                font-size: ${fontSizes[fontSize].button};
              }
              .quick-reply:hover {
                background-color: #e0e0e0;
                transform: translateY(-2px);
              }
              .timestamp {
                font-size: 10px;
                opacity: 0.6;
                margin-top: 4px;
                display: block;
              }
              .chat-scroll-area {
                flex: 1;
                overflow-y: auto;
                padding: 15px;
                display: flex;
                flex-direction: column;
                scrollbar-width: thin;
                scrollbar-color: #ccc transparent;
              }
              .chat-scroll-area::-webkit-scrollbar {
                width: 6px;
              }
              .chat-scroll-area::-webkit-scrollbar-track {
                background: transparent;
              }
              .chat-scroll-area::-webkit-scrollbar-thumb {
                background-color: #ccc;
                border-radius: 20px;
              }
            `}
          </style>

          {/* Header - Fixed Height */}
          
          <div style={{
            background: themes[theme].primary,
            color: 'white',
            padding: '15px 20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(0, 0, 0, 0.1)',
            height: '60px',
            minHeight: '60px',
            boxSizing: 'border-box',
          }}>
            <h2 style={{
              margin: 0,
              fontSize: fontSizes[fontSize].heading,
              fontWeight: '600',
            }}>
              Donation Chatbot
            </h2>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              {/* Settings Icon */}
              <div 
                onClick={toggleOptions}
                style={{
                  cursor: 'pointer',
                  fontSize: '16px',
                  width: '30px',
                  height: '30px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.2)',
                  marginRight: '10px',
                  transition: 'background 0.2s',
                }}
                onMouseOver={(e) => (e.target.style.background = 'rgba(255, 255, 255, 0.3)')}
                onMouseOut={(e) => (e.target.style.background = 'rgba(255, 255, 255, 0.2)')}
              >
                ⚙️
              </div>
              
              {/* Close Icon */}
              <div 
                onClick={toggleChat}
                style={{
                  cursor: 'pointer',
                  fontSize: '16px',
                  width: '30px',
                  height: '30px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.2)',
                  transition: 'background 0.2s',
                }}
                onMouseOver={(e) => (e.target.style.background = 'rgba(255, 255, 255, 0.3)')}
                onMouseOut={(e) => (e.target.style.background = 'rgba(255, 255, 255, 0.2)')}
              >
                ✕
              </div>
            </div>
          </div>

          {/* Settings Panel (conditionally rendered) - Fixed Height */}
          {showOptions && (
            <div style={{
              padding: '15px',
              borderBottom: '1px solid #eaeaea',
              animation: 'slideIn 0.2s ease-out',
              height: '200px',
              overflowY: 'auto',
              boxSizing: 'border-box',
            }}>
              <h3 style={{ 
                fontSize: fontSizes[fontSize].message, 
                margin: '0 0 10px 0' 
              }}>
                Chatbot Settings
              </h3>
              
              {/* Theme Selection */}
              <div style={{ marginBottom: '15px' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '5px', 
                  fontSize: fontSizes[fontSize].message 
                }}>
                  Theme:
                </label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <div 
                    onClick={() => setTheme('blue')}
                    style={{
                      width: '30px',
                      height: '30px',
                      background: themes.blue.primary,
                      borderRadius: '50%',
                      cursor: 'pointer',
                      border: theme === 'blue' ? '2px solid #333' : '2px solid transparent',
                    }}
                  />
                  <div 
                    onClick={() => setTheme('green')}
                    style={{
                      width: '30px',
                      height: '30px',
                      background: themes.green.primary,
                      borderRadius: '50%',
                      cursor: 'pointer',
                      border: theme === 'green' ? '2px solid #333' : '2px solid transparent',
                    }}
                  />
                  <div 
                    onClick={() => setTheme('purple')}
                    style={{
                      width: '30px',
                      height: '30px',
                      background: themes.purple.primary,
                      borderRadius: '50%',
                      cursor: 'pointer',
                      border: theme === 'purple' ? '2px solid #333' : '2px solid transparent',
                    }}
                  />
                </div>
              </div>
              
              {/* Font Size Selection */}
              <div style={{ marginBottom: '15px' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '5px',
                  fontSize: fontSizes[fontSize].message 
                }}>
                  Font Size:
                </label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    onClick={() => setFontSize('small')}
                    style={{
                      padding: '5px 10px',
                      background: fontSize === 'small' ? themes[theme].primary : '#f0f0f0',
                      color: fontSize === 'small' ? 'white' : '#333',
                      border: 'none',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      fontSize: '12px',
                    }}
                  >
                    Small
                  </button>
                  <button
                    onClick={() => setFontSize('medium')}
                    style={{
                      padding: '5px 10px',
                      background: fontSize === 'medium' ? themes[theme].primary : '#f0f0f0',
                      color: fontSize === 'medium' ? 'white' : '#333',
                      border: 'none',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      fontSize: '14px',
                    }}
                  >
                    Medium
                  </button>
                  <button
                    onClick={() => setFontSize('large')}
                    style={{
                      padding: '5px 10px',
                      background: fontSize === 'large' ? themes[theme].primary : '#f0f0f0',
                      color: fontSize === 'large' ? 'white' : '#333',
                      border: 'none',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      fontSize: '16px',
                    }}
                  >
                    Large
                  </button>
                </div>
              </div>
              
              {/* Actions */}
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={clearChat}
                  style={{
                    padding: '8px 12px',
                    background: '#f0f0f0',
                    color: '#333',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontSize: fontSizes[fontSize].button,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                  }}
                >
                  🗑️ Clear Chat
                </button>
                <button
                  onClick={downloadChatHistory}
                  style={{
                    padding: '8px 12px',
                    background: '#f0f0f0',
                    color: '#333',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontSize: fontSizes[fontSize].button,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                  }}
                >
                  💾 Save Chat
                </button>
              </div>
            </div>
          )}

          {/* Chat Content - Scrollable Area with Fixed Height */}
          <div 
            className="chat-scroll-area"
            style={{
              flex: 1,
              height: showOptions ? 'calc(500px - 60px - 200px - 121px)' : 'calc(500px - 60px - 121px)',
            }}
          >
            {chatHistory.map((msg, index) => (
              <div 
                key={index} 
                className={`message ${msg.type}`} 
                style={{ fontSize: fontSizes[fontSize].message }}
              >
                {msg.content}
                <span className="timestamp">{formatTimestamp()}</span>
              </div>
            ))}
            {isTyping && (
              <div className="typing-indicator message bot">
                <span></span>
                <span></span>
                <span></span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick Replies - Fixed Height */}
          <div style={{ 
            padding: '5px 15px',
            overflowX: 'auto',
            whiteSpace: 'nowrap',
            borderTop: '1px solid #eaeaea',
            display: chatHistory.length > 0 && chatHistory[chatHistory.length - 1].type === 'bot' ? 'block' : 'none',
            height: '50px',
            minHeight: '50px',
            boxSizing: 'border-box',
          }}>
            {quickReplies.map((reply, index) => (
              <div 
                key={index} 
                className="quick-reply"
                onClick={() => handleQuickReply(reply)}
              >
                {reply}
              </div>
            ))}
          </div>

          {/* Input area - Fixed Height */}
          <div style={{ 
            display: 'flex',
            position: 'relative',
            padding: '15px',
            borderTop: '1px solid #eaeaea',
            height: '71px',
            minHeight: '71px',
            boxSizing: 'border-box',
          }}>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about donations..."
              style={{
                width: '100%',
                padding: '12px 50px 12px 15px',
                border: '1px solid #ddd',
                borderRadius: '30px',
                fontSize: fontSizes[fontSize].message,
                outline: 'none',
                transition: 'all 0.3s',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = theme === 'blue' ? '#007bff' : theme === 'green' ? '#28a745' : '#6f42c1';
                e.target.style.boxShadow = `0 0 0 3px ${theme === 'blue' ? 'rgba(0, 123, 255, 0.1)' : theme === 'green' ? 'rgba(40, 167, 69, 0.1)' : 'rgba(111, 66, 193, 0.1)'}`;
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#ddd';
                e.target.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
              }}
            />
            <button
              onClick={handleSend}
              style={{
                position: 'absolute',
                right: '20px',
                top: '19px',
                padding: '8px',
                background: themes[theme].primary,
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                fontSize: fontSizes[fontSize].button,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'transform 0.2s',
              }}
              onMouseOver={(e) => (e.target.style.transform = 'scale(1.1)')}
              onMouseOut={(e) => (e.target.style.transform = 'scale(1)')}
            >
              →
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default DonationChatbot;