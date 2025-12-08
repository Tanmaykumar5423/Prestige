/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const [isHovering, setIsHovering] = useState(false);
  
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 400, mass: 0.1 }; 
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement;
      const clickable = target.closest('button') || 
                        target.closest('a') || 
                        target.closest('[data-hover="true"]');
      setIsHovering(!!clickable);
    };

    window.addEventListener('mousemove', updateMousePosition, { passive: true });
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Main Dot */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none hidden md:block"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div
          className="rounded-full bg-black/90 flex items-center justify-center backdrop-blur-sm"
          animate={{
            width: isHovering ? 80 : 8,
            height: isHovering ? 80 : 8,
            backgroundColor: isHovering ? '#DCC7A1' : '#000000',
            opacity: isHovering ? 0.9 : 1,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
        >
          <motion.span 
            className="z-10 text-white font-serif-accent italic tracking-wider text-sm overflow-hidden whitespace-nowrap"
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: isHovering ? 1 : 0,
              scale: isHovering ? 1 : 0.8,
            }}
            transition={{ duration: 0.2 }}
          >
            Découvrir
          </motion.span>
        </motion.div>
      </motion.div>
      
      {/* Trailing Ring */}
      <motion.div
         className="fixed top-0 left-0 z-[9998] pointer-events-none hidden md:block border border-black/20 rounded-full"
         style={{ x, y, translateX: '-50%', translateY: '-50%' }}
         animate={{
            width: isHovering ? 0 : 40,
            height: isHovering ? 0 : 40,
            opacity: isHovering ? 0 : 1
         }}
         transition={{ type: "tween", ease: "backOut", duration: 0.3 }}
      />
    </>
  );
};

export default CustomCursor;