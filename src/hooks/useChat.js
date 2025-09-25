import { useState, useCallback, useEffect } from 'react';
import { chatAPI } from '../services/api';
import toast from 'react-hot-toast';

export const useChat = (sessionId) => {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isConnected, setIsConnected] = useState(true);
  const [customerContext, setCustomerContext] = useState({
    skinType: '',
    concerns: [],
    currentRoutine: [],
    sensitivities: [],
    experienceLevel: 'beginner',
    preferredPriceRange: ''
  });

  // Initialize conversation
  useEffect(() => {
    const initializeChat = async () => {
      try {
        const history = await chatAPI.getConversationHistory(sessionId);
        if (history.messages && history.messages.length > 0) {
          setMessages(history.messages);
          setCustomerContext(history.context || customerContext);
        } else {
          // Add welcome message
          setMessages([{
            id: 1,
            sender: 'bot',
            text: "✨ Welcome to GlowSkin AI! I'm your personal skincare specialist, powered by advanced AI and years of dermatological expertise. What brings you here today?",
            timestamp: new Date(),
            confidence: 0.98,
            type: 'welcome'
          }]);
        }
        setIsConnected(true);
      } catch (error) {
        console.error('Failed to initialize chat:', error);
        setIsConnected(false);
        toast.error('Connection failed. Using offline mode.');
      }
    };

    initializeChat();
  }, [sessionId]);

  const sendMessage = useCallback(async (messageText, chatMode = 'expert') => {
    if (!messageText.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: messageText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    try {
      const response = await chatAPI.sendMessage(messageText, sessionId, customerContext, chatMode);
      
      const botMessage = {
        id: Date.now() + 1,
        sender: 'bot',
        text: response.response,
        timestamp: new Date(),
        confidence: response.confidence || 0.85,
        shouldEscalate: response.shouldEscalate,
        recommendations: response.recommendations
      };

      setMessages(prev => [...prev, botMessage]);
      
      if (response.context) {
        setCustomerContext(response.context);
      }

      if (response.shouldEscalate) {
        toast('A specialist will review this conversation', {
          icon: '👨‍⚕️',
          duration: 4000
        });
      }

    } catch (error) {
      console.error('Failed to send message:', error);
      setIsConnected(false);
      
      // Fallback response
      const errorMessage = {
        id: Date.now() + 1,
        sender: 'bot',
        text: "I'm having trouble connecting right now. Let me try to help you with what I know! Could you tell me more about your skin concerns?",
        timestamp: new Date(),
        confidence: 0.5,
        isError: true
      };
      
      setMessages(prev => [...prev, errorMessage]);
      toast.error('Connection issue - using offline mode');
    } finally {
      setIsTyping(false);
    }
  }, [sessionId, customerContext]);

  const updateContext = useCallback(async (newContext) => {
    try {
      const updatedContext = { ...customerContext, ...newContext };
      setCustomerContext(updatedContext);
      await chatAPI.updateCustomerContext(sessionId, updatedContext);
    } catch (error) {
      console.error('Failed to update context:', error);
    }
  }, [sessionId, customerContext]);

  const clearConversation = useCallback(() => {
    setMessages([{
      id: 1,
      sender: 'bot',
      text: "✨ Starting fresh! What would you like to know about skincare today?",
      timestamp: new Date(),
      confidence: 0.98
    }]);
    setCustomerContext({
      skinType: '',
      concerns: [],
      currentRoutine: [],
      sensitivities: [],
      experienceLevel: 'beginner',
      preferredPriceRange: ''
    });
  }, []);

  return {
    messages,
    isTyping,
    isConnected,
    customerContext,
    sendMessage,
    updateContext,
    clearConversation,
    setIsConnected
  };
};