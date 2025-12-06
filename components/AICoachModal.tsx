
import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot } from 'lucide-react';
import { askAICoach } from '../services/geminiService';
import { Exercise, ChatMessage } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface AICoachModalProps {
  exercise: Exercise;
  isOpen: boolean;
  onClose: () => void;
}

const AICoachModal: React.FC<AICoachModalProps> = ({ exercise, isOpen, onClose }) => {
  const { t, language } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize intro message when language or exercise changes
  useEffect(() => {
    setMessages([
        { role: 'model', text: t('ai_coach_intro', { exercise: exercise.name }) }
    ]);
  }, [language, exercise.name, t]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const responseText = await askAICoach(input, language, exercise);
    
    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      <div className="bg-gym-card w-full max-w-md h-[600px] max-h-[90vh] rounded-2xl flex flex-col border border-gym-primary/30 shadow-2xl pointer-events-auto relative overflow-hidden">
        
        {/* Header */}
        <div className="bg-gym-primary/10 p-4 border-b border-gym-primary/20 flex justify-between items-center">
            <div className="flex items-center gap-2 text-gym-primary">
                <Bot size={24} />
                <h3 className="font-bold">{t('ai_coach_title')}</h3>
            </div>
            <button onClick={onClose} className="text-gym-muted hover:text-white p-1">
                <X size={24} />
            </button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
                        msg.role === 'user' 
                        ? 'bg-gym-primary text-black font-semibold rounded-tr-none' 
                        : 'bg-slate-700 text-slate-100 rounded-tl-none'
                    }`}>
                        {msg.text}
                    </div>
                </div>
            ))}
            {loading && (
                <div className="flex justify-start">
                    <div className="bg-slate-700 text-slate-100 p-3 rounded-2xl rounded-tl-none text-xs italic opacity-70 animate-pulse">
                        {t('ai_thinking')}
                    </div>
                </div>
            )}
            <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-slate-700 bg-slate-900">
            <div className="flex gap-2">
                <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder={t('ask_placeholder')}
                    className="flex-1 bg-slate-800 border border-slate-700 rounded-full px-4 py-3 text-sm text-white focus:outline-none focus:border-gym-primary"
                />
                <button 
                    onClick={handleSend}
                    disabled={loading || !input.trim()}
                    className="bg-gym-primary text-gym-bg w-12 h-12 rounded-full flex items-center justify-center hover:bg-cyan-400 disabled:opacity-50 transition"
                >
                    <Send size={20} />
                </button>
            </div>
        </div>

      </div>
    </div>
  );
};

export default AICoachModal;
