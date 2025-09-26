import React from 'react';

export const QuickSuggestions = ({ onSuggestionClick }) => {
  const suggestions = [
    { 
      text: "I have oily skin and acne, what should I use?", 
      icon: "🫧", 
      category: "skin-type",
      description: "Get targeted acne treatment recommendations"
    },
    { 
      text: "My skin is very dry and tight", 
      icon: "💧", 
      category: "skin-type",
      description: "Find hydrating products for dry skin"
    },
    { 
      text: "Can I use retinol with vitamin C?", 
      icon: "🧪", 
      category: "ingredients",
      description: "Learn about ingredient interactions"
    },
    { 
      text: "I need an anti-aging routine", 
      icon: "✨", 
      category: "concerns",
      description: "Build a comprehensive anti-aging regimen"
    },
    { 
      text: "Recommend products for sensitive skin", 
      icon: "🌸", 
      category: "skin-type",
      description: "Gentle products for reactive skin"
    },
    { 
      text: "What's the best morning routine?", 
      icon: "🌅", 
      category: "routine",
      description: "Create an effective AM skincare routine"
    }
  ];

  const categoryColors = {
    'skin-type': 'from-blue-500 to-cyan-500',
    'ingredients': 'from-purple-500 to-pink-500',
    'concerns': 'from-rose-500 to-orange-500',
    'routine': 'from-green-500 to-emerald-500'
  };

  return (
    <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-blue-50 border-t border-gray-100">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-1">
          🚀 Popular questions to get started:
        </h3>
        <p className="text-xs text-gray-500">
          Click any suggestion below or ask your own question
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => onSuggestionClick(suggestion.text)}
            className="group flex flex-col items-start text-left bg-white hover:bg-gradient-to-br hover:from-purple-50 hover:to-pink-50 border border-gray-200 hover:border-purple-200 rounded-xl p-4 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-center gap-3 w-full mb-2">
              <div className={`p-2 rounded-lg bg-gradient-to-r ${categoryColors[suggestion.category]} text-white text-lg flex-shrink-0`}>
                {suggestion.icon}
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-800 group-hover:text-purple-700 transition-colors">
                  {suggestion.text}
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500 group-hover:text-purple-600 transition-colors pl-1">
              {suggestion.description}
            </p>
            <div className="mt-2 text-xs text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity">
              Click to ask this question →
            </div>
          </button>
        ))}
      </div>
      
      <div className="mt-4 p-3 bg-white/60 rounded-lg border border-purple-100">
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <span className="inline-block w-2 h-2 bg-purple-400 rounded-full animate-pulse"></span>
          <span>💡 Pro tip: Be specific about your skin type and concerns for the best recommendations!</span>
        </div>
      </div>
    </div>
  );
};