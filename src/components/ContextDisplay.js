import React from 'react';
import { Target, Heart, Sparkles, TrendingUp } from 'lucide-react';

export const ContextDisplay = ({ context }) => {
  // Don't render if no context available at all
  if (!context.skinType && (!context.concerns || context.concerns.length === 0)) {
    return null;
  }

  const Pill = ({ icon: Icon, label, colorClass = "bg-white/20 text-white" }) => (
    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm transition-all duration-300 hover:scale-105 border border-white/10 ${colorClass}`}>
      {Icon && <Icon className="w-3 h-3" />}
      <span>{label}</span>
    </div>
  );

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center gap-2 animate-in fade-in slide-in-from-top-4 duration-700">

        {/* Label */}
        <div className="mr-2 flex items-center gap-1.5 text-white/80 text-xs font-semibold uppercase tracking-wider">
          <Target className="w-3 h-3" />
          <span>Profile</span>
        </div>

        {/* Skin Type */}
        {context.skinType && (
          <Pill
            icon={Sparkles}
            label={`${context.skinType} skin`}
            colorClass="bg-brand-primary/20 text-indigo-100 border-indigo-500/30"
          />
        )}

        {/* Concerns */}
        {context.concerns && context.concerns.slice(0, 3).map((concern, idx) => (
          <Pill
            key={idx}
            icon={Heart}
            label={concern}
            colorClass="bg-brand-secondary/20 text-pink-100 border-pink-500/30"
          />
        ))}

        {/* Dynamic Counter if more concerns */}
        {context.concerns && context.concerns.length > 3 && (
          <Pill label={`+${context.concerns.length - 3} more`} />
        )}

        {/* Budget */}
        {context.preferredPriceRange && (
          <Pill
            icon={TrendingUp} // Abstract icon for budget/level
            label={`${context.preferredPriceRange}`}
            colorClass="bg-emerald-500/20 text-emerald-100 border-emerald-500/30"
          />
        )}

      </div>

      {/* Slim Progress Bar */}
      <div className="mt-2 h-0.5 w-full bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent transition-all duration-1000 ease-out"
          style={{
            width: `${Math.min(100, (
              (context.skinType ? 25 : 0) +
              (context.concerns?.length > 0 ? 25 : 0) +
              (context.experienceLevel ? 25 : 0) +
              (context.preferredPriceRange ? 25 : 0)
            ))}%`
          }}
        />
      </div>
    </div>
  );
};