import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, Sparkles, Settings, Brain, Shield, Heart, Wifi, Cpu } from 'lucide-react';
import { useChat } from '../hooks/useChat';
import { MessageBubble } from './MessageBubble';
import { QuickSuggestions } from './QuickSuggestions';
import { SettingsPanel } from './SettingsPanel';
import { ContextDisplay } from './ContextDisplay';
import { TypingIndicator } from './TypingIndicator';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

export const SkincareChat = ({ sessionId }) => {
  const {
    messages,
    isTyping,
    isConnected,
    customerContext,
    sendMessage,
    updateContext,
    clearConversation
  } = useChat(sessionId);

  const [inputValue, setInputValue] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [chatMode, setChatMode] = useState('expert');
  const [aiMode, setAiMode] = useState({ mode: 'loading', model: 'loading' });
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    const fetchAIMode = async () => {
      try {
        const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';
        const response = await axios.get(`${API_URL}/api/health`);
        setAiMode({
          mode: response.data.aiMode || 'mock',
          model: response.data.aiModel || 'mock',
          enabled: response.data.openaiEnabled
        });
      } catch (error) {
        console.error('Failed to fetch AI mode:', error);
        setAiMode({ mode: 'mock', model: 'mock', enabled: false });
      }
    };
    fetchAIMode();
  }, []);

  const handleSendMessage = () => {
    if (inputValue.trim() && !isTyping) {
      sendMessage(inputValue, chatMode);
      setInputValue('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="fixed inset-0 w-full h-full flex items-center justify-center bg-gray-50 overflow-hidden p-4 md:p-8 pt-safe md:pt-12">

      {/* Floating Orbs Background */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-500/30 rounded-full blur-[100px] animate-blob mix-blend-multiply pointer-events-none"></div>
      <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-pink-500/30 rounded-full blur-[100px] animate-blob animation-delay-2000 mix-blend-multiply pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[50%] bg-blue-500/30 rounded-full blur-[100px] animate-blob animation-delay-4000 mix-blend-multiply pointer-events-none"></div>

      {/* Main Glass Container */}
      <div className="w-full h-full md:h-auto md:max-h-[75vh] md:w-[95vw] max-w-6xl glass-panel md:rounded-3xl flex flex-col relative z-10 shadow-2xl ring-1 ring-white/20 overflow-hidden text-left bg-white/40 backdrop-blur-xl">

        {/* Header - Glassmorphism */}
        <div className="flex-shrink-0 px-4 md:px-8 py-4 border-b border-white/10 flex items-center justify-between bg-white/40 backdrop-blur-md z-20">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center shadow-lg shadow-brand-primary/20">
                <Bot className="text-white w-7 h-7" />
              </div>
              <div className="absolute -bottom-1 -right-1">
                {isConnected ? (
                  <div className="w-3.5 h-3.5 bg-emerald-400 border-2 border-white rounded-full"></div>
                ) : (
                  <div className="w-3.5 h-3.5 bg-red-400 border-2 border-white rounded-full"></div>
                )}
              </div>
            </div>

            <div>
              <h1 className="text-xl font-bold text-gray-800 tracking-tight flex items-center gap-2">
                Glowski AI
                <span className="px-2 py-0.5 rounded-full bg-brand-primary/10 text-brand-primary text-[10px] font-bold uppercase tracking-wider border border-brand-primary/20">
                  {chatMode}
                </span>
              </h1>
              <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                <Sparkles className="w-3 h-3 text-brand-secondary" />
                <span>Personal Skincare Specialist</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Mode Indicator */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-50/50 border border-gray-200/50 text-xs font-medium text-gray-600">
              {aiMode.enabled ? <Wifi className="w-3 h-3 text-emerald-500" /> : <Cpu className="w-3 h-3 text-amber-500" />}
              {aiMode.enabled ? 'OpenAI Active' : 'Mock Mode'}
            </div>

            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2.5 rounded-xl hover:bg-gray-100/50 text-gray-600 hover:text-brand-primary transition-all duration-200 border border-transparent hover:border-gray-200/50"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dynamic Context Header (HUD) */}
        <div className="px-8 py-2 bg-black/5 border-b border-white/5 backdrop-blur-[2px]">
          <ContextDisplay context={customerContext} />
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 scroll-smooth custom-scrollbar relative">
          {/* Welcome/Empty State */}
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-70">
              <div className="w-16 h-16 rounded-full bg-white/50 flex items-center justify-center mb-4">
                <Brain className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-500 font-medium">AI is ready to analyze your skin concern...</p>
            </div>
          )}

          <AnimatePresence mode='popLayout'>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <MessageBubble message={message} />
              </motion.div>
            ))}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <TypingIndicator />
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>



        {/* Input Area - Floating Bar */}
        <div className="flex-shrink-0 p-4 md:p-6 bg-white/60 backdrop-blur-xl border-t border-white/50 z-20">
          {messages.length <= 1 && (
            <div className="mb-4">
              <QuickSuggestions onSuggestionClick={setInputValue} />
            </div>
          )}

          <div className="relative group max-w-4xl mx-auto w-full">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/20 to-brand-secondary/20 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative flex items-end gap-2 bg-white/80 rounded-2xl p-2 shadow-sm border border-white/50 focus-within:ring-2 focus-within:ring-brand-primary/25 transition-all duration-300">
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about routines, ingredients, or products..."
                className="w-full bg-transparent border-none focus:ring-0 resize-none py-3 px-4 text-gray-700 placeholder-gray-500 font-medium leading-relaxed max-h-32 min-h-[52px]"
                rows="1"
                disabled={isTyping}
                style={{ height: 'auto' }}
              />
              <button
                onClick={handleSendMessage}
                disabled={isTyping || !inputValue.trim()}
                className="mb-1 p-3 rounded-xl bg-gray-900 text-white hover:bg-black disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-gray-900/20 active:scale-95 flex items-center justify-center shrink-0"
              >
                {isTyping ? <Sparkles className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              </button>
            </div>

            <div className="mt-2 text-center">
              <div className="inline-flex items-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-white/30 px-3 py-1 rounded-full border border-white/20">
                <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> Secure</span>
                <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> Personalized</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      <AnimatePresence>
        {showSettings && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm" onClick={() => setShowSettings(false)}>
            <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md">
              <SettingsPanel
                chatMode={chatMode}
                setChatMode={setChatMode}
                context={customerContext}
                updateContext={updateContext}
                onClose={() => setShowSettings(false)}
                onClearConversation={clearConversation}
              />
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};