import React from 'react';
import { Bot, User, CheckCircle2, AlertCircle, Clock } from 'lucide-react';

export const MessageBubble = ({ message }) => {
  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.9) return 'text-green-500';
    if (confidence >= 0.7) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getConfidenceIcon = (confidence) => {
    if (confidence >= 0.9) return <CheckCircle2 className="h-3 w-3" />;
    if (confidence >= 0.7) return <Clock className="h-3 w-3" />;
    return <AlertCircle className="h-3 w-3" />;
  };

  return (
    <div className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-xl ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
        <div className={`rounded-2xl px-6 py-4 shadow-lg ${
          message.sender === 'user' 
            ? 'bg-gradient-to-br from-purple-600 to-pink-600 text-white' 
            : `bg-white border ${message.isError ? 'border-red-200' : 'border-gray-100'} text-gray-800`
        }`}>
          <div className="flex items-start gap-3">
            {message.sender === 'bot' && (
              <div className={`rounded-full p-2 mt-1 ${
                message.isError 
                  ? 'bg-red-100' 
                  : 'bg-gradient-to-br from-purple-100 to-pink-100'
              }`}>
                <Bot className={`h-4 w-4 ${message.isError ? 'text-red-600' : 'text-purple-600'}`} />
              </div>
            )}
            {message.sender === 'user' && (
              <div className="bg-white/20 rounded-full p-2 mt-1">
                <User className="h-4 w-4 text-white" />
              </div>
            )}
            <div className="flex-1">
              <div className="whitespace-pre-line text-sm leading-relaxed">
                {message.text}
              </div>
              
              {/* Product Recommendations */}
              {message.recommendations && message.recommendations.length > 0 && (
                <div className="mt-4 space-y-2">
                  <p className="text-sm font-medium text-gray-700">Recommended Products:</p>
                  <div className="grid gap-2">
                    {message.recommendations.map((product, idx) => (
                      <div key={idx} className="bg-gray-50 rounded-lg p-3 text-sm">
                        <div className="font-medium">{product.name}</div>
                        <div className="text-gray-600">{product.description}</div>
                        <div className="text-purple-600 font-medium">{product.price}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Message Metadata */}
              <div className={`flex items-center justify-between mt-3 text-xs ${
                message.sender === 'user' ? 'text-white/80' : 'text-gray-500'
              }`}>
                <div className="flex items-center gap-2">
                  <span>{message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  {message.sender === 'bot' && message.confidence && (
                    <div className={`flex items-center gap-1 ${getConfidenceColor(message.confidence)}`}>
                      {getConfidenceIcon(message.confidence)}
                      <span>{Math.round(message.confidence * 100)}% confidence</span>
                    </div>
                  )}
                </div>
                {message.shouldEscalate && (
                  <div className="flex items-center gap-1 text-amber-600">
                    <AlertCircle className="h-3 w-3" />
                    <span>Specialist review</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};