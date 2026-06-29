import { motion } from 'motion/react';
import React from 'react';

interface SceneWrapperProps {
  children: React.ReactNode;
  className?: string;
  theme?: 'light' | 'dark';
}

export function SceneWrapper({ children, className = '', theme = 'light' }: SceneWrapperProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: 1.0,
        ease: [0.25, 0.1, 0, 1], // luxe ease
      }}
      className={`min-h-[90vh] w-full flex flex-col justify-between ${
        theme === 'dark' ? 'bg-[#1a1a1a] text-[#fafaf9]' : 'bg-[#fafaf9] text-[#1a1a1a]'
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}
