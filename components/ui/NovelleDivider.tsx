import { motion } from 'motion/react';

interface NovelleDividerProps {
  delay?: number;
  width?: string;
  className?: string;
}

export function NovelleDivider({ delay = 0.5, width = 'w-full', className = '' }: NovelleDividerProps) {
  return (
    <div className={`overflow-hidden py-4 ${className}`}>
      <motion.div
        initial={{ width: '0%' }}
        animate={{ width: '100%' }}
        transition={{
          duration: 1.4,
          delay,
          ease: [0.25, 0.1, 0, 1], // luxe ease
        }}
        className={`h-[1px] bg-neutral-300 ${width}`}
      />
    </div>
  );
}
