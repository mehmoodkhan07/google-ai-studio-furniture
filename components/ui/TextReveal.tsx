import { motion } from 'motion/react';

interface TextRevealProps {
  text: string;
  delay?: number;
  className?: string;
  italic?: boolean;
}

export function TextReveal({ text, delay = 0, className = '', italic = false }: TextRevealProps) {
  const characters = Array.from(text);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.03,
        delayChildren: delay,
      },
    },
  };

  const childVariants = {
    hidden: {
      opacity: 0,
      y: 12,
    },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 1.2,
          ease: [0.25, 0.1, 0, 1] as [number, number, number, number], // luxe ease
        },
      },
  };

  return (
    <motion.span
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`inline-block ${className} ${italic ? 'italic font-serif-garamond' : ''}`}
    >
      {characters.map((char, index) => (
        <motion.span
          key={index}
          variants={childVariants}
          className="inline-block"
          style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
}
