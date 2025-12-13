import React from 'react';
import { Sparkles, Droplets, Zap, Clock, Shield, Search } from 'lucide-react';

export const QuickSuggestions = ({ onSuggestionClick }) => {
  const suggestions = [
    {
      text: "I have oily skin and acne, what should I use?",
      icon: Sparkles,
      color: "text-blue-400",
      category: "Concerns"
    },
    {
      text: "My skin is very dry and tight",
      icon: Droplets,
      color: "text-cyan-400",
      category: "Concerns"
    },
    {
      text: "Can I use retinol with vitamin C?",
      icon: Zap,
      color: "text-yellow-400",
      category: "Ingredients"
    },
    {
      text: "What's the best morning routine?",
      icon: Clock,
      color: "text-orange-400",
      category: "Routine"
    },
    {
      text: "Recommend products for sensitive skin",
      icon: Shield,
      color: "text-pink-400",
      category: "Skin Type"
    },
    {
      text: "Find me a cheap cleanser",
      icon: Search,
      color: "text-emerald-400",
      category: "Budget"
    }
  ];

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 mb-3 px-1">
        <Sparkles className="w-3 h-3 text-brand-secondary" />
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Suggested Queries</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => onSuggestionClick(suggestion.text)}
            className="group relative flex items-start gap-3 p-3 text-left rounded-xl bg-white/40 hover:bg-white/60 active:bg-white/80 border border-white/40 hover:border-brand-primary/30 transition-all duration-300 hover:-translate-y-0.5"
          >
            <div className={`p-2 rounded-lg bg-white/50 group-hover:bg-white group-hover:shadow-md transition-all duration-300 ${suggestion.color}`}>
              <suggestion.icon className="w-4 h-4" />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-700 group-hover:text-brand-primary transition-colors line-clamp-2">
                {suggestion.text}
              </p>
              <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider font-bold">
                {suggestion.category}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};