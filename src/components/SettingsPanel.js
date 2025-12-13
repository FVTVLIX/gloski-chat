import React from 'react';
import { X, Trash2, RefreshCw, Monitor, BookOpen, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export const SettingsPanel = ({
  chatMode,
  setChatMode,
  context,
  updateContext,
  onClose,
  onClearConversation
}) => {
  const chatModes = [
    { value: 'expert', label: 'Expert', icon: Monitor, desc: 'Detailed & Scientific' },
    { value: 'quick', label: 'Quick', icon: Zap, desc: 'Fast & Concise' },
    { value: 'detailed', label: 'Guide', icon: BookOpen, desc: 'Step-by-step Help' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 10 }}
      className="w-full md:w-96 bg-white/80 backdrop-blur-xl border border-white/50 rounded-3xl shadow-2xl overflow-hidden"
    >
      {/* Header */}
      <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-white/40">
        <h3 className="font-bold text-gray-800 flex items-center gap-2">
          <span>Preferences</span>
        </h3>
        <button
          onClick={onClose}
          className="p-1.5 rounded-full hover:bg-black/5 text-gray-500 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-5 space-y-6 max-h-[60vh] overflow-y-auto custom-scrollbar">

        {/* Chat Mode Section */}
        <section>
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Response Style</h4>
          <div className="grid gap-2">
            {chatModes.map((mode) => (
              <button
                key={mode.value}
                onClick={() => setChatMode(mode.value)}
                className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 text-left ${chatMode === mode.value
                  ? 'bg-brand-primary/10 border-brand-primary text-brand-primary shadow-sm'
                  : 'bg-white/50 border-transparent hover:bg-white hover:border-gray-200 text-gray-600'
                  }`}
              >
                <div className={`p-2 rounded-lg ${chatMode === mode.value ? 'bg-white' : 'bg-gray-100'}`}>
                  <mode.icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-sm">{mode.label}</div>
                  <div className="text-xs opacity-70">{mode.desc}</div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Profile Section */}
        <section>
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">My Profile</h4>

          <div className="space-y-3">
            <div className="bg-white/50 p-3 rounded-xl border border-transparent hover:border-gray-200 transition-colors">
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Skin Type</label>
              <select
                value={context.skinType || ''}
                onChange={(e) => updateContext({ skinType: e.target.value })}
                className="w-full bg-transparent border-b border-gray-200 pb-1 text-sm font-semibold text-gray-800 focus:outline-none focus:border-brand-primary transition-colors"
              >
                <option value="">Auto-detect</option>
                <option value="oily">Oily</option>
                <option value="dry">Dry</option>
                <option value="combination">Combination</option>
                <option value="sensitive">Sensitive</option>
                <option value="normal">Normal</option>
              </select>
            </div>

            <div className="bg-white/50 p-3 rounded-xl border border-transparent hover:border-gray-200 transition-colors">
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Budget</label>
              <select
                value={context.preferredPriceRange || ''}
                onChange={(e) => updateContext({ preferredPriceRange: e.target.value })}
                className="w-full bg-transparent border-b border-gray-200 pb-1 text-sm font-semibold text-gray-800 focus:outline-none focus:border-brand-primary transition-colors"
              >
                <option value="">Any</option>
                <option value="budget">$ Low</option>
                <option value="mid">$$ Mid</option>
                <option value="premium">$$$ High</option>
              </select>
            </div>
          </div>
        </section>

        {/* Actions Section */}
        <section>
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Actions</h4>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={onClearConversation}
              className="flex flex-col items-center justify-center p-3 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 transition-colors gap-1 border border-red-100"
            >
              <Trash2 className="w-4 h-4" />
              <span className="text-xs font-medium">Clear Chat</span>
            </button>
            <button
              onClick={() => updateContext({
                skinType: '',
                concerns: [],
                currentRoutine: [],
                sensitivities: [],
                experienceLevel: 'beginner',
                preferredPriceRange: ''
              })}
              className="flex flex-col items-center justify-center p-3 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-600 transition-colors gap-1 border border-gray-200"
            >
              <RefreshCw className="w-4 h-4" />
              <span className="text-xs font-medium">Reset Profile</span>
            </button>
          </div>
        </section>

      </div>
    </motion.div>
  );
};