/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';

const FluidBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#FAF7F2]">
      {/* Subtle Grain Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
      
      {/* Elegant Gradient Wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-transparent to-[#DCC7A1]/10 pointer-events-none" />
      
      {/* Vertical Couture Lines - subtle structure */}
      <div className="absolute inset-0 flex justify-between px-6 md:px-24 pointer-events-none opacity-[0.03]">
        <div className="w-px h-full bg-black"></div>
        <div className="w-px h-full bg-black hidden md:block"></div>
        <div className="w-px h-full bg-black hidden md:block"></div>
        <div className="w-px h-full bg-black"></div>
      </div>
    </div>
  );
};

export default FluidBackground;