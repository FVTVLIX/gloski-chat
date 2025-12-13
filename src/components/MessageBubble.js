import React from 'react';
import { Bot, User, AlertCircle, ShoppingBag } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export const MessageBubble = ({ message }) => {
  const isBot = message.sender === 'bot';

  return (
    <div className={`flex w-full ${isBot ? 'justify-start' : 'justify-end'} group`}>
      <div className={`flex max-w-[85%] md:max-w-[75%] gap-4 ${isBot ? 'flex-row' : 'flex-row-reverse'}`}>

        {/* Avatar */}
        <div className="flex-shrink-0 mt-1">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-lg transform transition-transform duration-300 group-hover:scale-110 ${isBot
            ? 'bg-gradient-to-br from-brand-primary to-brand-secondary text-white'
            : 'bg-white text-gray-600 border border-gray-100'
            }`}>
            {isBot ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
          </div>
        </div>

        {/* Message Content */}
        <div className={`flex flex-col ${isBot ? 'items-start' : 'items-end'}`}>
          <div className={`relative px-6 py-4 rounded-2xl shadow-sm text-[15px] leading-relaxed transition-all duration-300 ${isBot
            ? 'bg-white/80 backdrop-blur-md text-gray-800 rounded-tl-none border border-white/50'
            : 'bg-gray-900 text-white rounded-tr-none shadow-xl shadow-gray-900/10'
            } prose prose-sm max-w-none prose-p:my-1 prose-headings:mb-2 prose-headings:mt-3 prose-strong:text-current prose-a:text-brand-primary`}>
            <ReactMarkdown
              components={{
                // Custom styling for markdown elements if needed
                p: ({ node, ...props }) => <p className="mb-2 last:mb-0" {...props} />,
                ul: ({ node, ...props }) => <ul className="list-disc ml-4 my-2 space-y-1" {...props} />,
                li: ({ node, ...props }) => <li className="pl-1" {...props} />
              }}
            >
              {message.text}
            </ReactMarkdown>

            {/* Timestamp & Meta */}
            <div className={`flex items-center gap-2 mt-2 text-[10px] uppercase tracking-wider font-bold opacity-0 group-hover:opacity-60 transition-opacity duration-300 ${isBot ? 'text-gray-400' : 'text-gray-300'
              }`}>
              <span>{new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              {message.confidence && (
                <>
                  <span>•</span>
                  <span>{(message.confidence * 100).toFixed(0)}% Match</span>
                </>
              )}
            </div>
          </div>

          {/* Product Recommendations (if any) */}
          {message.recommendations && message.recommendations.length > 0 && (
            <div className="mt-4 grid gap-3 w-full animate-in slide-in-from-left duration-500">
              {message.recommendations.map((product, idx) => (
                <div key={idx} className="bg-white/40 hover:bg-white/60 backdrop-blur-sm p-3 rounded-xl border border-white/40 flex items-center gap-3 transition-colors cursor-pointer group/product shadow-sm">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shrink-0">
                    <ShoppingBag className="w-5 h-5 text-brand-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-800 group-hover/product:text-brand-primary transition-colors">{product.name}</h4>
                    <p className="text-xs text-gray-500">{product.price}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Warning for low confidence */}
          {message.confidence && message.confidence < 0.7 && (
            <div className="mt-2 flex items-center gap-2 text-xs text-amber-600 bg-amber-50 px-3 py-1 rounded-lg border border-amber-100">
              <AlertCircle className="w-3 h-3" />
              <span>Low confidence response - please verify with a professional</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};