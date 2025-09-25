export const generateSessionId = () => {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  };
  
  export const formatTimestamp = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  
  export const extractSkinType = (message) => {
    const skinTypes = ['oily', 'dry', 'combination', 'sensitive', 'normal', 'mature'];
    const found = skinTypes.find(type => 
      message.toLowerCase().includes(type)
    );
    return found || '';
  };
  
  export const extractConcerns = (message) => {
    const concernMap = {
      'acne|breakout|pimple|zit': 'acne',
      'dry|flaky|tight|dehydrated': 'dryness',
      'wrinkle|aging|fine.line|sagging': 'anti-aging',
      'sensitive|irritation|redness|reactive': 'sensitivity',
      'dark.spot|hyperpigmentation|melasma|age.spot': 'pigmentation',
      'blackhead|whitehead|pore|sebaceous': 'pores',
      'rosacea|broken.capillaries': 'rosacea'
    };
    
    const concerns = [];
    for (const [pattern, concern] of Object.entries(concernMap)) {
      if (new RegExp(pattern, 'i').test(message)) {
        concerns.push(concern);
      }
    }
    return [...new Set(concerns)];
  };