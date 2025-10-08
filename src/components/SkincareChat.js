import React, { useState, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Settings, Star, CheckCircle2, AlertCircle, Clock, Zap, Brain, Target, Shield, Heart, Cpu, Wifi } from 'lucide-react';
import { useChat } from '../hooks/useChat';
import { MessageBubble } from './MessageBubble';
import { QuickSuggestions } from './QuickSuggestions';
import { SettingsPanel } from './SettingsPanel';
import { ContextDisplay } from './ContextDisplay';
import { TypingIndicator } from './TypingIndicator';
import axios from 'axios';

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

  // Fetch AI mode status on mount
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
    <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-rose-500 p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-white/20 backdrop-blur rounded-2xl p-4 border border-white/20">
                <Bot className="h-8 w-8 text-white" />
              </div>
              <div className="text-white">
                <h1 className="text-2xl font-bold flex items-center gap-2">
                  Glowski AI Specialist
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </h1>
                <p className="text-white/90 flex items-center gap-2">
                  <Brain className="h-4 w-4" />
                  AI-Powered Skincare Expert • Real-time Analysis
                  <div className={`flex items-center gap-1 ${isConnected ? 'text-green-300' : 'text-red-300'}`}>
                    <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-300' : 'bg-red-300'} animate-pulse`}></div>
                    {isConnected ? 'Connected' : 'Reconnecting'}
                  </div>
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              {/* AI Mode Indicator */}
              <div className={`hidden md:flex items-center gap-2 backdrop-blur rounded-xl px-4 py-2 border ${
                aiMode.enabled 
                  ? 'bg-green-500/20 border-green-300/30' 
                  : 'bg-yellow-500/20 border-yellow-300/30'
              }`}>
                {aiMode.enabled ? (
                  <Wifi className="h-4 w-4 text-green-200" />
                ) : (
                  <Cpu className="h-4 w-4 text-yellow-200" />
                )}
                <span className="text-white text-sm font-medium">
                  {aiMode.enabled ? `🤖 OpenAI (${aiMode.model})` : '💻 Mock Mode'}
                </span>
              </div>
              
              {/* Chat Mode Indicator */}
              <div className="hidden lg:flex items-center gap-2 bg-white/20 backdrop-blur rounded-xl px-4 py-2">
                <Sparkles className="h-4 w-4 text-white" />
                <span className="text-white text-sm font-medium">
                  {chatMode.charAt(0).toUpperCase() + chatMode.slice(1)} Mode
                </span>
              </div>
              
              <button 
                onClick={() => setShowSettings(!showSettings)}
                className="bg-white/20 backdrop-blur hover:bg-white/30 rounded-xl p-3 transition-colors border border-white/20"
              >
                <Settings className="h-5 w-5 text-white" />
              </button>
            </div>
          </div>

          <ContextDisplay context={customerContext} />
        </div>
      </div>

      {showSettings && (
        <SettingsPanel
          chatMode={chatMode}
          setChatMode={setChatMode}
          context={customerContext}
          updateContext={updateContext}
          onClose={() => setShowSettings(false)}
          onClearConversation={clearConversation}
        />
      )}

      {/* Messages Area */}
      <div className="h-[32rem] overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-gray-50/50 to-white">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        
        {isTyping && <TypingIndicator />}
      </div>

      {messages.length <= 1 && (
        <QuickSuggestions onSuggestionClick={setInputValue} />
      )}

      {/* Input Area */}
      <div className="p-6 bg-white border-t border-gray-100">
        <div className="flex gap-4">
          <div className="flex-1">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about skincare, ingredients, routines, or product recommendations..."
              className="w-full resize-none border-2 border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-400 transition-all duration-200 text-sm leading-relaxed"
              rows="3"
              disabled={isTyping}
            />
          </div>
          
          <button
            onClick={handleSendMessage}
            disabled={isTyping || inputValue.trim() === ''}
            className="bg-gradient-to-br from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-2xl px-8 py-4 transition-all duration-200 flex items-center gap-3 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <Send className="h-5 w-5" />
            <span className="font-medium">Send</span>
          </button>
        </div>
        
        <div className="flex items-center justify-between mt-4 text-xs text-gray-500">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Shield className="h-3 w-3" />
              <span>Enterprise-grade security</span>
            </div>
            <div className="flex items-center gap-1">
              <Heart className="h-3 w-3" />
              <span>Personalized recommendations</span>
            </div>
          </div>
          <div className="hidden md:block">
            Session: {sessionId.slice(-8)}
          </div>
        </div>
      </div>
    </div>
  );
};