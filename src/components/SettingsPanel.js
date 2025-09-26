import React from 'react';
import { X, Trash2, Download, Upload, RefreshCw } from 'lucide-react';

export const SettingsPanel = ({ 
  chatMode, 
  setChatMode, 
  context, 
  updateContext, 
  onClose, 
  onClearConversation 
}) => {
  const chatModes = [
    {
      value: 'expert',
      label: 'Expert Mode',
      description: 'Detailed explanations with scientific backing',
      icon: '🔬'
    },
    {
      value: 'quick',
      label: 'Quick Mode',
      description: 'Concise answers and fast recommendations',
      icon: '⚡'
    },
    {
      value: 'detailed',
      label: 'Comprehensive Mode',
      description: 'In-depth analysis with multiple options',
      icon: '📚'
    }
  ];

  const experienceLevels = [
    { value: 'beginner', label: 'Beginner', desc: 'New to skincare' },
    { value: 'intermediate', label: 'Intermediate', desc: 'Some experience' },
    { value: 'advanced', label: 'Advanced', desc: 'Skincare enthusiast' }
  ];

  const budgetRanges = [
    { value: '', label: 'Any Budget', desc: 'Show all options' },
    { value: 'budget', label: 'Budget-Friendly', desc: '$15-30 per product' },
    { value: 'mid', label: 'Mid-Range', desc: '$30-60 per product' },
    { value: 'premium', label: 'Premium', desc: '$60+ per product' }
  ];

  const handleContextUpdate = (field, value) => {
    updateContext({ [field]: value });
  };

  const exportConversation = () => {
    // Implementation for exporting conversation
    console.log('Exporting conversation...');
  };

  const importConversation = () => {
    // Implementation for importing conversation
    console.log('Importing conversation...');
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 border-b border-gray-200">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              ⚙️ Chat Preferences
            </h3>
            <p className="text-gray-600 text-sm">Customize your AI skincare consultation experience</p>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 bg-white rounded-full p-2 shadow-sm hover:shadow-md transition-all"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Response Style */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              🎯 Response Style
            </label>
            <div className="space-y-3">
              {chatModes.map((mode) => (
                <label key={mode.value} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="radio"
                    name="chatMode"
                    value={mode.value}
                    checked={chatMode === mode.value}
                    onChange={(e) => setChatMode(e.target.value)}
                    className="w-4 h-4 text-purple-600 focus:ring-purple-500 border-gray-300"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{mode.icon}</span>
                      <span className="font-medium text-gray-800 group-hover:text-purple-700 transition-colors">
                        {mode.label}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{mode.description}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Personal Profile */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              👤 Personal Profile
            </label>
            
            {/* Experience Level */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-gray-600 mb-2">Experience Level</label>
              <select 
                value={context.experienceLevel || 'beginner'}
                onChange={(e) => handleContextUpdate('experienceLevel', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-gray-50"
              >
                {experienceLevels.map(level => (
                  <option key={level.value} value={level.value}>
                    {level.label} - {level.desc}
                  </option>
                ))}
              </select>
            </div>

            {/* Budget Range */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-gray-600 mb-2">Preferred Budget</label>
              <select 
                value={context.preferredPriceRange || ''}
                onChange={(e) => handleContextUpdate('preferredPriceRange', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-gray-50"
              >
                {budgetRanges.map(range => (
                  <option key={range.value} value={range.value}>
                    {range.label} - {range.desc}
                  </option>
                ))}
              </select>
            </div>

            {/* Skin Type Override */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-2">Skin Type (Override)</label>
              <select 
                value={context.skinType || ''}
                onChange={(e) => handleContextUpdate('skinType', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-gray-50"
              >
                <option value="">Auto-detect from conversation</option>
                <option value="oily">Oily</option>
                <option value="dry">Dry</option>
                <option value="combination">Combination</option>
                <option value="sensitive">Sensitive</option>
                <option value="normal">Normal</option>
                <option value="mature">Mature</option>
              </select>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              🔧 Actions
            </label>
            
            <div className="space-y-3">
              {/* Clear Conversation */}
              <button 
                onClick={onClearConversation}
                className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors border border-red-200 hover:border-red-300"
              >
                <Trash2 className="h-4 w-4" />
                Clear Conversation
              </button>

              {/* Export Conversation */}
              <button 
                onClick={exportConversation}
                className="w-full flex items-center gap-3 px-3 py-2 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors border border-blue-200 hover:border-blue-300"
              >
                <Download className="h-4 w-4" />
                Export Chat
              </button>

              {/* Import Conversation */}
              <button 
                onClick={importConversation}
                className="w-full flex items-center gap-3 px-3 py-2 text-sm text-green-600 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors border border-green-200 hover:border-green-300"
              >
                <Upload className="h-4 w-4" />
                Import Chat
              </button>

              {/* Reset Profile */}
              <button 
                onClick={() => updateContext({
                  skinType: '',
                  concerns: [],
                  currentRoutine: [],
                  sensitivities: [],
                  experienceLevel: 'beginner',
                  preferredPriceRange: ''
                })}
                className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-600 hover:text-gray-700 hover:bg-gray-50 rounded-lg transition-colors border border-gray-200 hover:border-gray-300"
              >
                <RefreshCw className="h-4 w-4" />
                Reset Profile
              </button>
            </div>
          </div>
        </div>

        {/* Current Context Display */}
        {(context.skinType || context.concerns?.length > 0) && (
          <div className="mt-6 bg-white rounded-xl p-4 border border-purple-100">
            <h4 className="text-sm font-semibold text-gray-700 mb-2">Current Profile Summary:</h4>
            <div className="flex flex-wrap gap-2">
              {context.skinType && (
                <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full font-medium">
                  {context.skinType} skin
                </span>
              )}
              {context.concerns?.map((concern, idx) => (
                <span key={idx} className="px-3 py-1 bg-pink-100 text-pink-700 text-xs rounded-full font-medium">
                  {concern}
                </span>
              ))}
              {context.experienceLevel && (
                <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">
                  {context.experienceLevel} level
                </span>
              )}
              {context.preferredPriceRange && (
                <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">
                  {context.preferredPriceRange} budget
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};