import { useEffect } from 'react';
import { motion } from 'motion/react';
import { SceneWrapper } from '../ui/SceneWrapper';
import { TextReveal } from '../ui/TextReveal';

interface SceneProps {
  onNext: () => void;
}

export function OpeningScene({ onNext }: SceneProps) {
  useEffect(() => {
    // Auto advance in 5s
    const timer = setTimeout(() => {
      onNext();
    }, 5000);
    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <SceneWrapper theme="dark" className="p-8 md:p-16 h-screen flex flex-col justify-between">
      {/* Top Left: Prepared exclusively for */}
      <div className="flex justify-start">
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, delay: 0.4, ease: [0.25, 0.1, 0, 1] }}
          className="font-serif-garamond italic text-[13px] tracking-widest text-[#A09C95]"
        >
          Prepared exclusively for
        </motion.p>
      </div>

      {/* Center: NOVELLE HOME COUTURE */}
      <div className="flex flex-col items-center text-center py-12">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="text-[11px] uppercase tracking-[0.3em] mb-4 text-[#ea580c] font-black"
        >
          Bespoke Co-Creation System // 2026
        </motion.div>
        <h1 className="font-display font-black text-[50px] md:text-[100px] leading-[0.85] uppercase tracking-tighter text-[#fafaf9] mb-4">
          <span className="block">NOVELLE</span>
          <span className="text-[#ea580c]">COUTURE</span>
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ duration: 1.2, delay: 1.8 }}
          className="mt-4 text-sm md:text-base max-w-md leading-relaxed text-neutral-300 font-sans tracking-wide"
        >
          An immersive, high-contrast digital stage for bespoke seating specification and collaborative curation.
        </motion.p>
      </div>

      {/* Bottom Right: Concept Demo + growing line */}
      <div className="flex justify-between items-end border-t border-neutral-800/40 pt-6">
        <div>
          <span className="text-[10px] uppercase tracking-[0.15em] text-neutral-500 font-sans">
            A to Z Concept Pilot · 2026
          </span>
        </div>
        <div className="flex items-center gap-3">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.4, duration: 0.8 }}
            className="font-sans font-light text-[11px] tracking-[0.2em] uppercase text-[#A09C95]"
          >
            Concept Demo
          </motion.span>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 48 }}
            transition={{ delay: 2.4, duration: 0.8, ease: 'easeOut' }}
            className="h-[1px] bg-[#A09C95]"
          />
        </div>
      </div>
    </SceneWrapper>
  );
}
