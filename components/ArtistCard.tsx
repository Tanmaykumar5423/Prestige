/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { motion } from 'framer-motion';
import { CollectionItem } from '../types';
import { ArrowRight } from 'lucide-react';

interface CollectionCardProps {
  item: CollectionItem;
  onClick: () => void;
  index: number;
}

const CollectionCard: React.FC<CollectionCardProps> = ({ item, onClick, index }) => {
  return (
    <motion.div
      className="group relative w-full cursor-pointer flex flex-col gap-6"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
      onClick={onClick}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#FAF7F2]">
        <motion.img 
          src={item.image} 
          alt={item.title} 
          className="h-full w-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-out"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
            <div className="bg-white/90 backdrop-blur-sm p-4 px-8 border border-[#DCC7A1] transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="font-heading uppercase tracking-widest text-sm text-black">View Residence</span>
            </div>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col items-center text-center space-y-2">
        <span className="text-xs font-serif-accent italic text-[#DCC7A1] tracking-wider">
           No. {index + 1} — {item.category}
        </span>
        <h3 className="text-2xl md:text-3xl font-heading text-black group-hover:text-[#6b5c41] transition-colors duration-300">
          {item.title}
        </h3>
        <div className="w-8 h-px bg-black/20 group-hover:w-16 transition-all duration-500" />
      </div>
    </motion.div>
  );
};

export default CollectionCard;