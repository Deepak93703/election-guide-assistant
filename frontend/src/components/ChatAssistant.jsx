import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Send, Bot, User, Loader2, MessageSquare } from 'lucide-react';
import { getAssistantResponse } from '../services/assistantService';
import { sanitizeInput, validateChatMessage } from '../utils/sanitize';
import './ChatAssistant.css';

export default function ChatAssistant() {
  const { t } = useTranslation();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Initialize with greeting
  useEffect(() => {
    setMessages([
      { id: 1, type: 'bot', content: t('assistant.greeting') }
    ]);
  }, [t]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (e) => {
    e?.preventDefault();
    
    const sanitized = sanitizeInput(input);
    const validation = validateChatMessage(sanitized);
    
    if (!validation.valid) return;

    const userMsg = { id: Date.now(), type: 'user', content: sanitized };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      // Get bot response
      const response = await getAssistantResponse(sanitized);
      const botMsg = { id: Date.now() + 1, type: 'bot', content: response };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error("Chat Error:", error);
      const errorMsg = { id: Date.now() + 1, type: 'bot', content: t('common.error') };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setInput(suggestion);
    // Use setTimeout to allow state to update before sending
    setTimeout(() => {
       const form = document.getElementById('chat-form');
       if(form) form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
    }, 0);
  };

  // Convert markdown-like syntax to HTML safely
  const formatMessage = (content) => {
    // Simple markdown parsing for bold and newlines
    const formatted = content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br />');
    
    return <div dangerouslySetInnerHTML={{ __html: formatted }} />;
  };

  const suggestions = t('assistant.suggestions', { returnObjects: true });

  return (
    <section id="assistant" className="chat-section section-padding">
      <div className="container">
        <div className="section-header text-center">
          <div className="badge badge-primary">💬 AI Powered</div>
          <h2 className="section-title">{t('assistant.title')}</h2>
          <p className="section-subtitle mx-auto">{t('assistant.subtitle')}</p>
        </div>

        <div className="chat-container card">
          <div className="chat-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`chat-message ${msg.type}`}>
                <div className="chat-avatar">
                  {msg.type === 'bot' ? <Bot size={20} /> : <User size={20} />}
                </div>
                <div className="chat-bubble">
                  {formatMessage(msg.content)}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="chat-message bot typing">
                <div className="chat-avatar"><Bot size={20} /></div>
                <div className="chat-bubble">
                  <div className="typing-indicator">
                    <span></span><span></span><span></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-suggestions">
            {Array.isArray(suggestions) && suggestions.map((suggestion, idx) => (
              <button 
                key={idx} 
                className="chat-suggestion-btn"
                onClick={() => handleSuggestionClick(suggestion)}
              >
                {suggestion}
              </button>
            ))}
          </div>

          <form id="chat-form" onSubmit={handleSend} className="chat-input-area">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('assistant.placeholder')}
              className="chat-input"
              maxLength={500}
              disabled={isTyping}
            />
            <button 
              type="submit" 
              className="chat-send-btn"
              disabled={!input.trim() || isTyping}
              aria-label={t('assistant.send')}
            >
              {isTyping ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
