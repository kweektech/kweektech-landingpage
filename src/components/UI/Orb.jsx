import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const Orb = ({ color }) => {
  // Randomize start positions and animation paths for each orb
  const randomValues = useMemo(() => ({
    x: [Math.random() * 20, Math.random() * -20, Math.random() * 20],
    y: [Math.random() * 20, Math.random() * -20, Math.random() * 20],
    duration: 10 + Math.random() * 10,
    delay: Math.random() * 5,
    size: Math.floor(Math.random() * (300 - 150 + 1) + 150),
    top: `${Math.random() * 80}%`,
    left: `${Math.random() * 80}%`,
  }), []);

  const gradient = color === 'blue' 
    ? 'bg-blue-600/30' 
    : 'bg-magenta-600/30'; // Note: Magenta is often 'pink-600' in standard Tailwind

  return (
    <motion.div
      initial={{ x: 0, y: 0, opacity: 0 }}
      animate={{
        x: randomValues.x,
        y: randomValues.y,
        opacity: [0.4, 0.7, 0.4],
      }}
      transition={{
        duration: randomValues.duration,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
        delay: randomValues.delay,
      }}
      className={`absolute rounded-full blur-[80px] pointer-events-none ${gradient}`}
      style={{
        width: randomValues.size,
        height: randomValues.size,
        top: randomValues.top,
        left: randomValues.left,
        mixBlendMode: 'screen'
      }}
    />
  );
};
export default Orb;