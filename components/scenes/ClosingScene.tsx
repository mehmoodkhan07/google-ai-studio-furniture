import { motion } from 'motion/react';
import { SceneWrapper } from '../ui/SceneWrapper';

interface ClosingSceneProps {
  onRestart: () => void;
}

export function ClosingScene({ onRestart }: ClosingSceneProps) {
  return (
    <SceneWrapper theme="dark" className="min-h-screen p-8 md:p-16 flex flex-col justify-between relative bg-[#1a1a1a]">
      
      {/* Top Header */}
      <div className="flex justify-start">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="font-display tracking-[0.3em] text-[#ea580c] uppercase font-black text-xs"
        >
          Novelle Home Couture Pilot Wrap-up
        </motion.p>
      </div>

      {/* Centerpiece Staggered Presentation */}
      <div className="flex flex-col items-center justify-center text-center space-y-6 max-w-xl mx-auto py-12">
        
        {/* Thank You Card */}
        <motion.h2
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.6, ease: [0.25, 0.1, 0, 1] }}
          className="font-display font-black text-5xl uppercase tracking-tighter text-[#fafaf9]"
        >
          Thank you for your time.
        </motion.h2>

        {/* Center Divider Line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 80 }}
          transition={{ duration: 0.6, delay: 2.4, ease: 'easeOut' }}
          className="h-[2px] bg-[#ea580c] mx-auto"
        />

        {/* Dynamic Pitch Paragraph Lines */}
        <div className="space-y-3 pt-2">
          {[
            'If this direction resonates with your team,',
            "I'd love to explore a pilot experience",
            'for one flagship collection.'
          ].map((line, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 3.0 + idx * 0.15, ease: 'easeOut' }}
              className="font-sans font-semibold text-xs tracking-widest text-[#787878] uppercase text-center leading-relaxed"
            >
              {line}
            </motion.p>
          ))}
        </div>

        {/* Signature */}
        <div className="w-full flex justify-end pr-4 pt-4">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ duration: 0.8, delay: 4.8 }}
            className="font-display font-black text-xs text-[#ea580c] tracking-[0.25em] uppercase"
          >
            — Mehmood Khan
          </motion.span>
        </div>

      </div>

      {/* Bottom Legal Credits & Restart Button */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-end border-t-2 border-[#fafaf9] pt-6">
        
        {/* Disclaimer Fine Print */}
        <div className="text-left space-y-1">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 5.8 }}
            className="font-sans text-[9px] text-[#787878] uppercase tracking-[0.15em] font-black leading-normal"
          >
            Furniture model used for concept demonstration only.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 5.8 }}
            className="font-sans text-[9px] text-[#787878] uppercase tracking-[0.15em] font-black leading-normal"
          >
            Prepared for Novelle Home Couture.
          </motion.p>
        </div>

        {/* Restart experience pilot button */}
        <div>
          <button
            onClick={onRestart}
            className="text-xs uppercase tracking-[0.25em] font-black text-[#fafaf9] hover:bg-[#ea580c] transition-all py-3.5 px-6 border-2 border-[#fafaf9] hover:border-[#ea580c] rounded-[2px] focus:outline-none bg-transparent cursor-pointer"
          >
            Restart Pilot
          </button>
        </div>

      </div>

    </SceneWrapper>
  );
}
