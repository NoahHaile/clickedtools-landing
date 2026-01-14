import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, MessageCircle } from 'lucide-react';
import { ChatMessage } from '../types';
import { sendMessageToGemini } from '../services/geminiService';

export const AiChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hi! I'm the ClickedTools AI assistant. I can help you understand how we automate complex workflows. What's on your mind?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    const trimmedInput = input.trim();
    if (!trimmedInput || isLoading) return;

    const userMsg = trimmedInput;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      let responseText = await sendMessageToGemini(userMsg);
      // Clean up markdown bolding since we requested plain text in system instructions
      responseText = responseText.replace(/\*/g, '').trim();
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 bg-brand-accent-yellow text-brand-dark p-5 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all z-50 flex items-center justify-center border-none"
          aria-label="Open AI Assistant"
        >
          <MessageCircle className="w-7 h-7" aria-hidden="true" />
        </button>
      )}

      {isOpen && (
        <div 
          className="fixed bottom-6 right-6 w-full max-w-[90vw] sm:max-w-sm bg-brand-beige rounded-[24px] shadow-[0_20px_60px_rgba(0,0,0,0.2)] border border-black/5 flex flex-col z-50 overflow-hidden animate-fade-in-up" 
          style={{ height: '580px', maxHeight: '85vh' }}
          role="complementary"
          aria-label="AI Chatbot Interface"
        >
          {/* Header */}
          <div className="bg-brand-accent-yellow p-5 flex justify-between items-center text-brand-dark shadow-sm">
            <div className="flex items-center gap-3">
              <div className="bg-white p-2 rounded-xl shadow-sm">
                <Bot className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-none">Assistant</span>
                <span className="text-[10px] uppercase tracking-widest opacity-60 font-bold mt-1">Live Support</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="p-2 hover:bg-black/5 rounded-full transition-colors"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5 no-scrollbar bg-brand-beige/50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-[18px] px-5 py-4 text-base shadow-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-brand-secondary text-white rounded-tr-none'
                      : 'bg-white text-brand-dark border border-slate-100 rounded-tl-none whitespace-pre-wrap'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-100 rounded-[18px] rounded-tl-none px-6 py-4 shadow-sm flex gap-2" aria-label="Thinking...">
                  <span className="w-1.5 h-1.5 bg-brand-accent-yellow rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="w-1.5 h-1.5 bg-brand-accent-yellow rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="w-1.5 h-1.5 bg-brand-accent-yellow rounded-full animate-bounce"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-5 bg-white border-t border-slate-100">
            <div className="flex gap-3 items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask about our n8n builds..."
                className="flex-1 bg-brand-beige border border-transparent rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-brand-accent-yellow transition-all text-brand-dark"
                aria-label="Type your message"
              />
              <button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="bg-brand-dark text-white p-3.5 rounded-xl hover:bg-black transition-all disabled:opacity-20 disabled:cursor-not-allowed shadow-md"
                aria-label="Send message"
              >
                <Send className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <p className="text-center mt-3 text-[10px] uppercase tracking-tighter text-slate-400 font-bold">
              Powered by Google Gemini 3
            </p>
          </div>
        </div>
      )}
    </>
  );
};