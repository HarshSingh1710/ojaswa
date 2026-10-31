import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, X, Bot, User, ShieldAlert, CornerDownLeft } from 'lucide-react';
import { ChatMessage } from '../types';

interface AiBotanicalAdvisorProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
}

const STARTER_PROMPTS = [
  'How do I take the complete Wellness Kit?',
  'What is the formula behind OJASWA XL Oil?',
  'Why is Swarna Bhasma included in Gold Capsules?',
  'Are OJASWA formulations safe for daily use?'
];

export const AiBotanicalAdvisor: React.FC<AiBotanicalAdvisorProps> = ({
  isOpen,
  onClose,
  onOpen,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      role: 'model',
      text: 'Namaste. I am your OJASWA Botanical Wellness Guide by Sidhi Enterprises. I can assist you with product ingredients, classical Ayurvedic properties, and daily usage rituals for OJASWA XL Oil, Gold Capsules, or Gold Powder. How may I assist your wellness path today?',
      timestamp: 'Just now',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = async (userText?: string) => {
    const textToSend = userText || input;
    if (!textToSend.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: textToSend.trim(),
      timestamp: 'Just now',
    };

    setMessages(prev => [...prev, userMessage]);
    if (!userText) setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend.trim(),
          history: messages.slice(-4),
        }),
      });

      const data = await response.json();
      const modelMessage: ChatMessage = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: data.reply || 'Namaste. Please feel free to ask about any OJASWA botanical remedy.',
        timestamp: 'Just now',
      };
      setMessages(prev => [...prev, modelMessage]);
    } catch (err) {
      const fallbackMsg: ChatMessage = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: 'All OJASWA formulations are crafted under AYUSH-certified standards by Sidhi Enterprises. You may also connect directly with our wellness team via WhatsApp for personalized guidance.',
        timestamp: 'Just now',
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Docked Floating Trigger Button if closed */}
      {!isOpen && (
        <button
          onClick={onOpen}
          className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 px-4 py-3 bg-[#174C3A] text-[#F7F5EC] rounded-full shadow-xl hover:bg-[#0F3528] active:scale-95 transition-all group border border-[#CBD6C1]/40"
          aria-label="Open AI Ayurvedic Guide"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-[#DEC88E] animate-pulse" />
          <span className="text-xs font-semibold tracking-wide">Ayurveda Guide</span>
          <Sparkles className="w-4 h-4 text-[#DEC88E] group-hover:rotate-12 transition-transform" />
        </button>
      )}

      {/* Slide-Up Chat Window */}
      {isOpen && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[92vw] sm:w-[420px] h-[550px] max-h-[85vh] bg-[#FCFAF5] border border-[#CBD6C1] rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="p-4 bg-[#F7F5EC] border-b border-[#CBD6C1]/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#174C3A] text-[#F7F5EC] flex items-center justify-center">
                <Bot className="w-4 h-4 text-[#DEC88E]" />
              </div>
              <div>
                <h3 className="font-serif text-base font-semibold text-[#174C3A] leading-tight">
                  OJASWA Botanical Advisor
                </h3>
                <span className="text-[10px] text-[#5C6E63] flex items-center gap-1">
                  <span>Powered by Sidhi Enterprises</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#174C3A] font-medium">Safe Botanical Wisdom</span>
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-[#5C6E63] hover:text-[#174C3A] hover:bg-[#CBD6C1]/30 transition-colors"
              aria-label="Close Advisor"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Safety Disclaimer Banner */}
          <div className="px-3.5 py-1.5 bg-[#EEF3EA] border-b border-[#CBD6C1]/40 flex items-center gap-2 text-[10px] text-[#5C6E63]">
            <ShieldAlert className="w-3.5 h-3.5 text-[#174C3A] shrink-0" />
            <span>Educational guidance only. Does not replace professional physician consultation.</span>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#FAF8F2]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'model' && (
                  <div className="w-6 h-6 rounded-full bg-[#174C3A] text-[#F7F5EC] flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5 text-[#DEC88E]" />
                  </div>
                )}
                <div
                  className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#174C3A] text-[#F7F5EC] rounded-tr-none'
                      : 'bg-[#FCFAF5] text-[#29362E] border border-[#CBD6C1] rounded-tl-none shadow-xs'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-2.5 justify-start">
                <div className="w-6 h-6 rounded-full bg-[#174C3A] text-[#F7F5EC] flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-3.5 h-3.5 text-[#DEC88E]" />
                </div>
                <div className="bg-[#FCFAF5] border border-[#CBD6C1] p-3 rounded-2xl rounded-tl-none text-xs text-[#5C6E63] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#174C3A] animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#174C3A] animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#174C3A] animate-bounce [animation-delay:0.4s]" />
                  <span className="ml-1 text-[11px]">Consulting Ayurvedic pharmacopoeia...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Starter Suggestions */}
          <div className="p-2.5 bg-[#FCFAF5] border-t border-[#CBD6C1]/40 flex gap-2 overflow-x-auto no-scrollbar">
            {STARTER_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(prompt)}
                disabled={isLoading}
                className="text-[11px] text-[#174C3A] bg-[#FAF8F2] hover:bg-[#EEF3EA] border border-[#CBD6C1] px-2.5 py-1 rounded-lg whitespace-nowrap shrink-0 transition-colors disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-[#F7F5EC] border-t border-[#CBD6C1]/60 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about ingredients, dosage, or safety..."
              className="flex-1 px-3 py-2 bg-[#FCFAF5] border border-[#CBD6C1] rounded-xl text-xs text-[#29362E] focus:outline-none focus:border-[#174C3A]"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="w-8 h-8 rounded-xl bg-[#174C3A] text-[#F7F5EC] flex items-center justify-center hover:bg-[#0F3528] disabled:opacity-50 transition-colors shrink-0"
              aria-label="Send query"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
