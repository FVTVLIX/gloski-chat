import React from 'react';
import { motion } from 'framer-motion';

export const TypingIndicator = () => {
  return (
    <div className="flex justify-start w-full mb-4 pl-[3.5rem]">
      <div className="bg-white/60 backdrop-blur-sm px-4 py-3 rounded-2xl rounded-tl-none border border-white/40 shadow-sm flex items-center gap-2 w-fit">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((dot) => (
            <motion.div
              key={dot}
              className="w-1.5 h-1.5 bg-brand-primary/60 rounded-full"
              animate={{
                y: ["0%", "-50%", "0%"],
                scale: [1, 1.2, 1],
                opacity: [0.4, 1, 0.4]
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: dot * 0.15,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
        <span className="text-xs font-medium text-gray-400 ml-2 animate-pulse">
          Analyzing...
        </span>
      </div>
    </div>
  );
};