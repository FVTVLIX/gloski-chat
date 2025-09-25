import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { SkincareChat } from './SkincareChat';
import { generateSessionId } from './utils/helpers';

const SkincareAIApp = () => {
  const [sessionId] = useState(() => generateSessionId());
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50">
      <div className="container mx-auto px-4 py-8">
        <SkincareChat sessionId={sessionId} />
      </div>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
            borderRadius: '12px'
          }
        }}
      />
    </div>
  );
};

export default SkincareAIApp;
