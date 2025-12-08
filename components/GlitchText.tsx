/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { motion, Variants } from 'framer-motion';

interface GradientTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  delay?: number;
}

const GradientText: React.FC<GradientTextProps> = ({ text, as: Component = 'span', className = '', delay = 0 }) => {
  // Split text into words for stagger effect
  const words = text.split(" ");

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: (i: number = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: delay * i },
    }),
  };

  const child: Variants = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <Component className={`relative inline-block overflow-hidden ${className}`}>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="flex flex-wrap gap-x-[0.25em] gap-y-2 items-baseline"
      >
        {words.map((word, index) => (
          <motion.span variants={child} key={index} className="inline-block origin-bottom">
            {word}
          </motion.span>
        ))}
      </motion.div>
    </Component>
  );
};

export default GradientText;