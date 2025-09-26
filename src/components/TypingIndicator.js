import React from 'react';
import { Bot, Zap, Brain, Sparkles } from 'lucide-react';

export const TypingIndicator = () => {
  const thinkingPhrases = [
    "Analyzing your skin concerns...",
    "Consulting our ingredient database...",
    "Formulating personalized recommendations...",
    "Cross-referencing product compatibility...",
    "Crafting your skincare solution...",
    "Processing dermatological data..."
  ];

  const [currentPhrase, setCurrentPhrase] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhrase((prev) => (prev + 1) % thinkingPhrases.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex justify-start">
      <div className="bg-white border border-gray-100 rounded-2xl px-6 py-4 shadow-lg max-w-md">
        <div className="flex items-center gap-3">
          {/* AI Avatar */}
          <div className="relative">
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-full p-2">
              <Bot className="h-4 w-4 text-purple-600" />
            </div>
            {/* Pulsing indicator */}
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse border-2 border-white"></div>
          </div>
          
          <div className="flex-1">
            {/* Main thinking text */}
            <div className="flex items-center gap-2 mb-2">
              <Brain className="h-4 w-4 text-purple-500 animate-pulse" />
              <span className="text-gray-700 text-sm font-medium transition-all duration-500">
                {thinkingPhrases[currentPhrase]}
              </span>
            </div>
            
            {/* Animated dots */}
            <div className="flex items-center gap-2">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
              
              {/* AI processing indicators */}
              <div className="flex items-center gap-1 ml-3">
                <Zap className="h-3 w-3 text-yellow-500 animate-pulse" />
                <span className="text-xs text-gray-500">AI Processing</span>
                <Sparkles className="h-3 w-3 text-purple-400 animate-spin" style={{ animationDuration: '3s' }} />
              </div>
            </div>
          </div>
        </div>
        
        {/* Progress bar */}
        <div className="mt-3 bg-gray-100 rounded-full h-1.5 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
        </div>
        
        {/* Fun fact */}
        <div className="mt-2 text-xs text-gray-500 italic">
          💡 Did you know? Our AI considers over 1,000+ ingredient interactions!
        </div>
      </div>
    </div>
  );
};