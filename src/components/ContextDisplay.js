import React from 'react';
import { Target, User, Heart, DollarSign, Award } from 'lucide-react';

export const ContextDisplay = ({ context }) => {
  // Don't render if no context available
  if (!context.skinType && (!context.concerns || context.concerns.length === 0)) {
    return null;
  }

  const getExperienceIcon = (level) => {
    switch (level) {
      case 'beginner': return '🌱';
      case 'intermediate': return '🌿';
      case 'advanced': return '🌳';
      default: return '👤';
    }
  };

  const getBudgetIcon = (range) => {
    switch (range) {
      case 'budget': return '💰';
      case 'mid': return '💎';
      case 'premium': return '👑';
      default: return '💳';
    }
  };

  const getSkinTypeColor = (skinType) => {
    switch (skinType) {
      case 'oily': return 'bg-blue-100 text-blue-700';
      case 'dry': return 'bg-orange-100 text-orange-700';
      case 'sensitive': return 'bg-pink-100 text-pink-700';
      case 'combination': return 'bg-purple-100 text-purple-700';
      case 'normal': return 'bg-green-100 text-green-700';
      case 'mature': return 'bg-amber-100 text-amber-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getConcernColor = (index) => {
    const colors = [
      'bg-red-100 text-red-700',
      'bg-yellow-100 text-yellow-700',
      'bg-indigo-100 text-indigo-700',
      'bg-teal-100 text-teal-700',
      'bg-rose-100 text-rose-700'
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="mt-4 bg-white/10 backdrop-blur rounded-xl p-4 border border-white/20">
      <div className="flex items-center gap-2 text-white text-sm mb-3">
        <Target className="h-4 w-4" />
        <strong>Your Skincare Profile:</strong>
      </div>
      
      <div className="flex flex-wrap items-center gap-2">
        {/* Skin Type */}
        {context.skinType && (
          <div className={`flex items-center gap-2 ${getSkinTypeColor(context.skinType)} rounded-full px-3 py-1 text-sm font-medium`}>
            <span>🧴</span>
            <span>{context.skinType} skin</span>
          </div>
        )}

        {/* Concerns */}
        {context.concerns && context.concerns.map((concern, idx) => (
          <div key={idx} className={`flex items-center gap-2 ${getConcernColor(idx)} rounded-full px-3 py-1 text-sm font-medium`}>
            <Heart className="h-3 w-3" />
            <span>{concern}</span>
          </div>
        ))}

        {/* Experience Level */}
        {context.experienceLevel && context.experienceLevel !== 'beginner' && (
          <div className="flex items-center gap-2 bg-white/20 text-white rounded-full px-3 py-1 text-sm font-medium">
            <span>{getExperienceIcon(context.experienceLevel)}</span>
            <span>{context.experienceLevel}</span>
          </div>
        )}

        {/* Budget Range */}
        {context.preferredPriceRange && (
          <div className="flex items-center gap-2 bg-white/20 text-white rounded-full px-3 py-1 text-sm font-medium">
            <span>{getBudgetIcon(context.preferredPriceRange)}</span>
            <span>{context.preferredPriceRange} budget</span>
          </div>
        )}

        {/* Current Routine Count */}
        {context.currentRoutine && context.currentRoutine.length > 0 && (
          <div className="flex items-center gap-2 bg-white/20 text-white rounded-full px-3 py-1 text-sm font-medium">
            <Award className="h-3 w-3" />
            <span>{context.currentRoutine.length} products tracked</span>
          </div>
        )}
      </div>

      {/* Progress Indicator */}
      <div className="mt-3 flex items-center gap-2">
        <div className="flex-1 bg-white/20 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-yellow-400 to-green-400 h-2 rounded-full transition-all duration-500"
            style={{
              width: `${Math.min(100, (
                (context.skinType ? 25 : 0) +
                (context.concerns?.length > 0 ? 25 : 0) +
                (context.experienceLevel ? 25 : 0) +
                (context.preferredPriceRange ? 25 : 0)
              ))}%`
            }}
          ></div>
        </div>
        <span className="text-white/80 text-xs">
          Profile: {Math.round((
            (context.skinType ? 25 : 0) +
            (context.concerns?.length > 0 ? 25 : 0) +
            (context.experienceLevel ? 25 : 0) +
            (context.preferredPriceRange ? 25 : 0)
          ))}% complete
        </span>
      </div>
    </div>
  );
};