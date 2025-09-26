// ===== SRC/COMPONENTS/MESSAGEBUBBLE.JS - COMPLETE =====
import React, { useState } from 'react';
import { 
  Bot, 
  User, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  ThumbsUp, 
  ThumbsDown, 
  Copy, 
  Share, 
  ExternalLink,
  Star,
  ShoppingCart,
  Info,
  Zap,
  Award,
  TrendingUp
} from 'lucide-react';

export const MessageBubble = ({ message, onFeedback, onProductClick }) => {
  const [showActions, setShowActions] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [copySuccess, setCopySuccess] = useState(false);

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

  const getConfidenceText = (confidence) => {
    if (confidence >= 0.9) return 'High confidence';
    if (confidence >= 0.7) return 'Medium confidence';
    return 'Low confidence';
  };

  const getBubbleGradient = (sender, isError) => {
    if (sender === 'user') {
      return 'bg-gradient-to-br from-purple-600 to-pink-600 text-white';
    }
    if (isError) {
      return 'bg-gradient-to-br from-red-50 to-red-100 border border-red-200 text-gray-800';
    }
    return 'bg-white border border-gray-100 text-gray-800';
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(message.text);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleFeedback = (type) => {
    setFeedback(type);
    if (onFeedback) {
      onFeedback(message.id, type);
    }
  };

  const shareMessage = () => {
    if (navigator.share) {
      navigator.share({
        title: 'GlowSkin AI Recommendation',
        text: message.text
      });
    }
  };

  const formatMessageText = (text) => {
    // Enhanced text formatting for better readability
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold text
      .replace(/\*(.*?)\*/g, '<em>$1</em>') // Italic text
      .replace(/•/g, '•') // Bullet points
      .replace(/(\d+%)/g, '<span class="font-semibold text-purple-600">$1</span>'); // Highlight percentages
  };

  const renderProductRecommendations = () => {
    if (!message.recommendations || message.recommendations.length === 0) {
      return null;
    }

    return (
      <div className="mt-4 space-y-3">
        <div className="flex items-center gap-2">
          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent flex-1"></div>
          <div className="flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full">
            <Award className="h-3 w-3 text-purple-600" />
            <span className="text-xs font-semibold text-purple-700 uppercase tracking-wide">
              Recommended Products
            </span>
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent flex-1"></div>
        </div>
        
        <div className="grid gap-3">
          {message.recommendations.map((product, idx) => (
            <div 
              key={idx} 
              className="group bg-gradient-to-r from-gray-50 to-purple-50 hover:from-purple-50 hover:to-pink-50 rounded-xl p-4 border border-gray-100 hover:border-purple-200 transition-all duration-300 cursor-pointer transform hover:scale-[1.02]"
              onClick={() => onProductClick && onProductClick(product)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-semibold text-gray-800 text-sm group-hover:text-purple-700 transition-colors">
                      {product.name}
                    </h4>
                    {product.isPopular && (
                      <div className="flex items-center gap-1 bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full text-xs font-medium">
                        <TrendingUp className="h-3 w-3" />
                        Popular
                      </div>
                    )}
                  </div>
                  
                  <p className="text-gray-600 text-xs mb-3 leading-relaxed">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-purple-600 font-bold text-sm">
                        {product.price}
                      </span>
                      
                      {product.originalPrice && (
                        <span className="text-gray-400 text-xs line-through">
                          {product.originalPrice}
                        </span>
                      )}
                      
                      {product.rating && (
                        <div className="flex items-center gap-1">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                className={`w-3 h-3 ${
                                  i < Math.floor(product.rating) 
                                    ? 'text-yellow-400 fill-current' 
                                    : 'text-gray-300'
                                }`} 
                              />
                            ))}
                          </div>
                          <span className="text-xs text-gray-500 ml-1">
                            ({product.rating})
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {product.inStock !== false && (
                        <button className="flex items-center gap-1 bg-purple-600 hover:bg-purple-700 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors">
                          <ShoppingCart className="h-3 w-3" />
                          Add to Cart
                        </button>
                      )}
                      
                      <button className="flex items-center gap-1 text-purple-600 hover:text-purple-700 text-xs font-medium transition-colors p-1.5">
                        <ExternalLink className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                  
                  {/* Key Ingredients */}
                  {product.keyIngredients && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Zap className="h-3 w-3 text-purple-500" />
                        <span className="text-xs font-medium text-gray-700">Key Ingredients:</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {product.keyIngredients.map((ingredient, i) => (
                          <span 
                            key={i}
                            className="bg-white border border-purple-200 text-purple-700 px-2 py-0.5 rounded-full text-xs"
                          >
                            {ingredient}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Benefits */}
                  {product.benefits && (
                    <div className="mt-2">
                      <div className="flex items-center gap-2 mb-1">
                        <CheckCircle2 className="h-3 w-3 text-green-500" />
                        <span className="text-xs font-medium text-gray-700">Benefits:</span>
                      </div>
                      <ul className="text-xs text-gray-600 space-y-0.5">
                        {product.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-center gap-1">
                            <span className="w-1 h-1 bg-green-400 rounded-full"></span>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Out of Stock Overlay */}
              {product.inStock === false && (
                <div className="absolute inset-0 bg-gray-100/80 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-medium">
                    Currently Out of Stock
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
        
        {/* Recommendation Summary */}
        <div className="mt-3 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100">
          <div className="flex items-center gap-2 text-sm text-blue-800">
            <Info className="h-4 w-4" />
            <span className="font-medium">Complete Routine Total: </span>
            <span className="font-bold">
              ${message.recommendations.reduce((sum, product) => {
                const price = parseFloat(product.price.replace('$', ''));
                return sum + (isNaN(price) ? 0 : price);
              }, 0).toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    );
  };

  const renderMessageMetadata = () => {
    return (
      <div className={`flex items-center justify-between mt-3 text-xs ${
        message.sender === 'user' ? 'text-white/80' : 'text-gray-500'
      }`}>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          
          {/* AI Confidence Indicator */}
          {message.sender === 'bot' && message.confidence && (
            <div className={`flex items-center gap-1 ${getConfidenceColor(message.confidence)} bg-white px-2 py-1 rounded-full border`}>
              {getConfidenceIcon(message.confidence)}
              <span className="font-medium">{Math.round(message.confidence * 100)}%</span>
              <span className="hidden sm:inline">• {getConfidenceText(message.confidence)}</span>
            </div>
          )}
          
          {/* Processing Time */}
          {message.processingTime && (
            <div className="flex items-center gap-1 text-gray-400">
              <Zap className="h-3 w-3" />
              <span>{message.processingTime}ms</span>
            </div>
          )}
        </div>

        {/* Status Indicators */}
        <div className="flex items-center gap-2">
          {message.shouldEscalate && (
            <div className="flex items-center gap-1 bg-amber-100 text-amber-700 px-2 py-1 rounded-full border border-amber-200">
              <AlertCircle className="h-3 w-3" />
              <span className="font-medium">Specialist Review</span>
            </div>
          )}
          
          {message.isError && (
            <div className="flex items-center gap-1 bg-red-100 text-red-700 px-2 py-1 rounded-full border border-red-200">
              <AlertCircle className="h-3 w-3" />
              <span className="font-medium">Connection Issue</span>
            </div>
          )}
          
          {message.type === 'welcome' && (
            <div className="flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded-full border border-green-200">
              <CheckCircle2 className="h-3 w-3" />
              <span className="font-medium">AI Ready</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderMessageActions = () => {
    if (!showActions || message.sender !== 'bot') return null;

    return (
      <div className="absolute -right-2 top-2 bg-white rounded-xl shadow-lg border border-gray-200 flex items-center gap-1 p-1 opacity-0 group-hover:opacity-100 transition-all duration-200 z-10">
        {/* Feedback Buttons */}
        <button
          onClick={() => handleFeedback('positive')}
          className={`p-2 rounded-lg transition-all duration-200 ${
            feedback === 'positive' 
              ? 'bg-green-100 text-green-600 scale-110' 
              : 'hover:bg-gray-100 text-gray-500 hover:text-green-600'
          }`}
          title="This was helpful"
        >
          <ThumbsUp className="h-3 w-3" />
        </button>
        
        <button
          onClick={() => handleFeedback('negative')}
          className={`p-2 rounded-lg transition-all duration-200 ${
            feedback === 'negative' 
              ? 'bg-red-100 text-red-600 scale-110' 
              : 'hover:bg-gray-100 text-gray-500 hover:text-red-600'
          }`}
          title="This wasn't helpful"
        >
          <ThumbsDown className="h-3 w-3" />
        </button>
        
        <div className="w-px h-4 bg-gray-200 mx-1"></div>
        
        {/* Copy Button */}
        <button
          onClick={copyToClipboard}
          className={`p-2 rounded-lg transition-all duration-200 ${
            copySuccess
              ? 'bg-blue-100 text-blue-600'
              : 'hover:bg-gray-100 text-gray-500 hover:text-blue-600'
          }`}
          title={copySuccess ? 'Copied!' : 'Copy message'}
        >
          <Copy className="h-3 w-3" />
        </button>
        
        {/* Share Button */}
        <button
          onClick={shareMessage}
          className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-purple-600 transition-all duration-200"
          title="Share response"
        >
          <Share className="h-3 w-3" />
        </button>
      </div>
    );
  };

  return (
    <div 
      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className={`max-w-2xl ${message.sender === 'user' ? 'order-2' : 'order-1'} relative group`}>
        <div className={`rounded-2xl px-6 py-4 shadow-lg transition-all duration-200 hover:shadow-xl ${
          getBubbleGradient(message.sender, message.isError)
        }`}>
          <div className="flex items-start gap-3">
            {/* Avatar */}
            {message.sender === 'bot' && (
              <div className={`rounded-full p-2 mt-1 flex-shrink-0 ${
                message.isError 
                  ? 'bg-red-100 border border-red-200' 
                  : 'bg-gradient-to-br from-purple-100 to-pink-100 border border-purple-200'
              }`}>
                <Bot className={`h-4 w-4 ${message.isError ? 'text-red-600' : 'text-purple-600'}`} />
              </div>
            )}
            
            {message.sender === 'user' && (
              <div className="bg-white/20 rounded-full p-2 mt-1 flex-shrink-0 border border-white/30">
                <User className="h-4 w-4 text-white" />
              </div>
            )}
            
            <div className="flex-1 min-w-0">
              {/* Message Content */}
              <div 
                className="text-sm leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: formatMessageText(message.text)
                }}
              />
              
              {/* Product Recommendations */}
              {renderProductRecommendations()}
              
              {/* Message Metadata */}
              {renderMessageMetadata()}
            </div>
          </div>
        </div>
        
        {/* Message Actions */}
        {renderMessageActions()}
        
        {/* Feedback Success Indicator */}
        {feedback && (
          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
            <div className={`px-3 py-1 rounded-full text-xs font-medium ${
              feedback === 'positive' 
                ? 'bg-green-100 text-green-700' 
                : 'bg-red-100 text-red-700'
            }`}>
              Thank you for your feedback!
            </div>
          </div>
        )}
      </div>
    </div>
  );
};