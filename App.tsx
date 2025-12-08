
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, Star, PenTool, Coffee, Droplet, Armchair, Gem, Leaf, Wine } from 'lucide-react';
import FluidBackground from './components/FluidBackground';
import GradientText from './components/GlitchText';
import CustomCursor from './components/CustomCursor';
import CollectionCard from './components/ArtistCard';
import AIChat from './components/AIChat';
import { CollectionItem } from './types';

// --- DATA ---

const COLLECTIONS: CollectionItem[] = [
  { 
    id: '1', 
    title: 'Le Penthouse Palais', 
    category: 'Haute Couture', 
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2653&auto=format&fit=crop',
    price: '€18,500,000',
    description: 'An exclusive series of residences crafted with runway-level sophistication. A floating palace above the Champs-Élysées featuring hand-carved marble fireplaces.',
    features: ['360° Views', 'Marble Interior', 'Private Elevator']
  },
  { 
    id: '2', 
    title: 'Maison de Verre', 
    category: 'Prêt-à-Vivre', 
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2574&auto=format&fit=crop',
    price: '€6,200,000',
    description: 'Modern luxury, ready to be lived in with effortless elegance. Modern transparency meets classic stone in a masterclass of light.',
    features: ['Floor-to-ceiling Glass', 'Smart Home', 'Zen Garden']
  },
  { 
    id: '3', 
    title: 'L’Atelier Doré', 
    category: 'Éditions Limitées', 
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2670&auto=format&fit=crop',
    price: '€9,800,000',
    description: 'Ultra-private, ultra-bespoke homes created for collectors of distinction. A converted artist atelier with gold-leaf vaulted ceilings.',
    features: ['6m Ceilings', 'Gold Leaf', 'Studio Space']
  },
];

const CRAFTSMANSHIP = [
  { title: "Ornate Moldings", image: "https://images.unsplash.com/photo-1629822409062-8e0a11d9501a?q=80&w=2574&auto=format&fit=crop", desc: "Plaster work restored by Louvre artisans." },
  { title: "Stone Carving", image: "https://images.unsplash.com/photo-1603531105995-1f8cb1519782?q=80&w=2574&auto=format&fit=crop", desc: "Hand-chiseled limestone facades." },
  { title: "Ironwork", image: "https://images.unsplash.com/photo-1550355191-aa8a80b41353?q=80&w=2670&auto=format&fit=crop", desc: "Forged balconies with gold accents." },
  { title: "Wood Joinery", image: "https://images.unsplash.com/photo-1610360797306-694406691469?q=80&w=2574&auto=format&fit=crop", desc: "Versailles parquet floors." }
];

const MOODBOARD_TILES = [
  { 
    id: 1, 
    type: 'texture', 
    src: 'https://images.unsplash.com/photo-1550340499-a6c603072b09?q=80&w=2600&auto=format&fit=crop', 
    alt: 'Haussmann Facade',
    revealSrc: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?q=80&w=2674&auto=format&fit=crop'
  },
  { 
    id: 2, 
    type: 'detail', 
    src: 'https://images.unsplash.com/photo-1577083288073-40892c0860a4?q=80&w=2676&auto=format&fit=crop', 
    alt: 'Gold Trim',
    revealSrc: 'https://images.unsplash.com/photo-1505691938895-1758d7bab58d?q=80&w=2670&auto=format&fit=crop'
  },
  { 
    id: 3, 
    type: 'material', 
    src: 'https://images.unsplash.com/photo-1617325247661-675ab4b64b51?q=80&w=2670&auto=format&fit=crop', 
    alt: 'Velvet',
    revealSrc: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2600&auto=format&fit=crop'
  },
  { 
    id: 4, 
    type: 'texture', 
    src: 'https://images.unsplash.com/photo-1618220252344-836e3d949471?q=80&w=2574&auto=format&fit=crop', 
    alt: 'Marble',
    revealSrc: 'https://images.unsplash.com/photo-1584622050111-993a426fbf0a?q=80&w=2670&auto=format&fit=crop'
  },
];

const AMENITIES = [
  { icon: Armchair, title: 'Parisian Salon', desc: 'A lounge curated with vintage Dior Home furniture.', image: 'https://images.unsplash.com/photo-1551516594-56cb78394645?q=80&w=2530&auto=format&fit=crop' },
  { icon: Coffee, title: 'Prestige Tea Room', desc: 'Rare blends served in Hermès porcelain.', image: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=2670&auto=format&fit=crop' },
  { icon: Droplet, title: 'Perfume Library', desc: 'Create your home\'s scent with a master nose.', image: 'https://images.unsplash.com/photo-1615529328331-f8e2645f7473?q=80&w=2670&auto=format&fit=crop' },
  { icon: Leaf, title: 'Rose Garden', desc: 'A private sanctuary inspired by the Tuileries.', image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=2532&auto=format&fit=crop' },
  { icon: Wine, title: 'Champagne Rooftop', desc: 'Sunset views with vintage selections.', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2670&auto=format&fit=crop' },
  { icon: Star, title: 'Fashion Concierge', desc: 'Direct line to Paris Fashion Week access.', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=2676&auto=format&fit=crop' },
];

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCollection, setActiveCollection] = useState<CollectionItem | null>(null);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FAF7F2] text-[#1a1a1a] selection:bg-[#DCC7A1] selection:text-white cursor-auto md:cursor-none overflow-x-hidden">
      <CustomCursor />
      <FluidBackground />
      <AIChat />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-12 py-6 bg-[#FAF7F2]/80 backdrop-blur-md border-b border-[#DCC7A1]/20 transition-all duration-300">
        <div className="font-heading text-2xl font-bold tracking-[0.2em] text-black cursor-default z-50">
          PRESTIGE
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-12 text-xs font-bold tracking-[0.2em] uppercase text-[#1a1a1a]">
          {['Maison', 'Collections', 'Atelier', 'Contact'].map((item) => (
            <button 
              key={item} 
              onClick={() => scrollToSection(item.toLowerCase())}
              className="hover:text-[#DCC7A1] transition-colors relative group"
              data-hover="true"
            >
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-px bg-[#DCC7A1] transition-all duration-300 group-hover:w-full"></span>
            </button>
          ))}
        </div>
        <button 
          onClick={() => scrollToSection('contact')}
          className="hidden md:inline-block border border-[#1a1a1a] px-8 py-3 text-[10px] font-bold tracking-[0.25em] uppercase hover:bg-[#1a1a1a] hover:text-white transition-all duration-500"
          data-hover="true"
        >
          Private Viewing
        </button>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-black z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
           {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-[#FAF7F2] flex flex-col items-center justify-center gap-10 md:hidden"
          >
            {['Maison', 'Collections', 'Atelier', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-4xl font-heading font-light text-black hover:text-[#DCC7A1] transition-colors"
              >
                {item}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. HERO SECTION - Couture Runway Intro */}
      <header className="relative h-screen min-h-[700px] flex flex-col items-center justify-center overflow-hidden px-4 pt-20">
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0 z-0"
        >
          {/* Black and white Paris vibe */}
          <img 
            src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2673&auto=format&fit=crop" 
            alt="Paris Architecture" 
            className="w-full h-full object-cover opacity-90 grayscale contrast-125" 
          />
          <div className="absolute inset-0 bg-[#FAF7F2]/20 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7F2] via-transparent to-transparent opacity-80" />
        </motion.div>

        <div className="z-10 text-center flex flex-col items-center max-w-5xl mx-auto relative">
           {/* Couture Stitch Indicator */}
           <motion.div
             initial={{ height: 0 }}
             animate={{ height: 80 }}
             transition={{ duration: 1.5, delay: 0.2 }}
             className="w-px bg-black mb-8 mx-auto"
           />
           
           <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 1, delay: 0.5 }}
             className="border border-black/30 px-4 py-1 mb-8"
           >
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold">La Maison Prestige</span>
           </motion.div>

           <GradientText 
              text="Architecture Tailored to Perfection" 
              as="h1" 
              className="text-[12vw] md:text-[6vw] leading-[0.95] font-heading text-[#1a1a1a] text-center mb-6"
              delay={0.2}
           />

           <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 1 }}
              className="text-lg md:text-xl font-serif-accent italic text-[#6b5c41] tracking-widest max-w-lg"
           >
             Haute-couture residences inspired by Parisian artistry.
           </motion.h2>

           <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 1.5, duration: 1 }}
             className="mt-16"
           >
              <button 
                onClick={() => scrollToSection('maison')}
                className="group flex flex-col items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] hover:text-[#DCC7A1] transition-colors"
                data-hover="true"
              >
                Explore The Maison
                <span className="w-px h-12 bg-black/20 group-hover:bg-[#DCC7A1] group-hover:h-20 transition-all duration-500 mt-2" />
              </button>
           </motion.div>
        </div>
      </header>

      {/* 2. LA MAISON PRESTIGE - Atelier Page */}
      <section id="maison" className="relative py-24 md:py-40 px-6 md:px-12 max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-32 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative order-2 lg:order-1"
          >
             <div className="aspect-[3/4] overflow-hidden relative border-r border-b border-[#DCC7A1]/50 p-2">
               <img 
                 src="https://images.unsplash.com/photo-1550340499-a6c603072b09?q=80&w=2600&auto=format&fit=crop" 
                 alt="Maison Facade" 
                 className="w-full h-full object-cover grayscale-[20%]"
               />
               {/* Fashion House Tag */}
               <div className="absolute top-8 right-8 bg-white/90 backdrop-blur-sm px-4 py-2 border border-[#1a1a1a]/10">
                  <span className="text-[10px] uppercase tracking-widest">Est. 2025</span>
               </div>
             </div>
          </motion.div>

          <motion.div 
            className="order-1 lg:order-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          >
             <h4 className="text-[#DCC7A1] text-xs font-bold uppercase tracking-[0.3em] mb-6">The House Signature</h4>
             <h2 className="text-4xl md:text-5xl font-heading mb-10 leading-tight">
               Precision of <br/> <span className="italic font-serif-accent">Haute Couture</span>
             </h2>
             
             {/* Collection Note Style */}
             <div className="border-l-2 border-[#DCC7A1] pl-8 mb-10">
               <p className="text-xl md:text-2xl font-serif-accent italic text-[#2E2E2E] leading-relaxed">
                 "Each home is crafted with the precision of haute couture — bespoke, refined, timeless. Houses crafted as couture pieces — bespoke, refined, made with emotion."
               </p>
             </div>

             <div className="mb-12">
               <img src="https://upload.wikimedia.org/wikipedia/commons/e/e4/Signature_sample.svg" alt="Signature" className="h-16 opacity-60 mb-4" />
               <button className="text-xs uppercase tracking-widest border-b border-black pb-1 hover:text-[#DCC7A1] hover:border-[#DCC7A1] transition-colors" data-hover="true">
                 Our Architectural Philosophy
               </button>
             </div>
          </motion.div>
        </div>
      </section>

      {/* 3. THE PRESTIGE COLLECTION - Les Résidences Couture */}
      <section id="collections" className="py-24 md:py-32 bg-white">
        <div className="px-6 md:px-12 max-w-[1800px] mx-auto">
          <div className="flex flex-col items-center text-center mb-24">
            <span className="text-[#DCC7A1] uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block">Les Résidences Couture</span>
            <h2 className="text-5xl md:text-7xl font-heading mb-6">La Collection</h2>
            <div className="flex flex-wrap justify-center gap-8 text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-400 mt-4">
               <span className="text-black border-b border-black pb-1">All</span>
               <span className="hover:text-black cursor-pointer transition-colors" data-hover="true">Haute Couture</span>
               <span className="hover:text-black cursor-pointer transition-colors" data-hover="true">Prêt-à-Vivre</span>
               <span className="hover:text-black cursor-pointer transition-colors" data-hover="true">Éditions Limitées</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
            {COLLECTIONS.map((item, index) => (
              <CollectionCard 
                key={item.id} 
                item={item} 
                index={index}
                onClick={() => setActiveCollection(item)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. THE ATELIER - Behind the Craft */}
      <section id="atelier" className="py-24 md:py-32 bg-[#FAF7F2] overflow-hidden">
        <div className="px-6 md:px-12 max-w-[1800px] mx-auto mb-16 flex justify-between items-end">
          <div>
            <h2 className="text-4xl md:text-5xl font-heading mb-4">The Atelier</h2>
            <p className="font-serif-accent italic text-gray-500 text-lg">Every detail is hand-finished, every curve is sculpted.</p>
          </div>
          <div className="hidden md:block w-32 h-px bg-black/20" />
        </div>

        {/* Horizontal Scroll Snap for Craftsmanship */}
        <div className="flex overflow-x-auto gap-8 px-6 md:px-12 pb-12 snap-x snap-mandatory hide-scrollbar">
          {CRAFTSMANSHIP.map((craft, i) => (
             <motion.div 
               key={i}
               className="min-w-[85vw] md:min-w-[400px] snap-center group cursor-pointer"
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               transition={{ delay: i * 0.1, duration: 0.8 }}
               viewport={{ once: true }}
             >
               <div className="aspect-[4/5] overflow-hidden mb-6 relative">
                 <img src={craft.image} alt={craft.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                 <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
               </div>
               <div className="flex flex-col">
                 <span className="text-[10px] text-[#DCC7A1] uppercase tracking-widest mb-2">0{i+1} — Craft</span>
                 <h3 className="text-2xl font-heading mb-2">{craft.title}</h3>
                 <p className="text-sm text-gray-500 font-light max-w-xs">{craft.desc}</p>
               </div>
             </motion.div>
          ))}
        </div>
      </section>

      {/* 5. PARISIAN SILHOUETTE - Moodboard */}
      <section className="py-24 md:py-32 bg-[#1a1a1a] text-[#FAF7F2]">
        <div className="px-6 md:px-12 max-w-[1800px] mx-auto">
          <div className="mb-20 text-center">
            <h2 className="text-3xl md:text-4xl font-heading mb-4">Parisian Silhouette</h2>
            <p className="text-gray-400 font-serif-accent italic">Architecture as fashion. Hover to reveal the interior application.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {MOODBOARD_TILES.map((tile) => (
               <div key={tile.id} className="relative aspect-square group overflow-hidden cursor-crosshair">
                 {/* Texture Layer (Front) */}
                 <div className="absolute inset-0 z-10 transition-opacity duration-700 ease-in-out group-hover:opacity-0">
                   <img src={tile.src} alt={tile.alt} className="w-full h-full object-cover" />
                   <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1">
                     <span className="text-[10px] uppercase tracking-widest text-white">{tile.alt}</span>
                   </div>
                 </div>
                 
                 {/* Reveal Layer (Back) */}
                 <div className="absolute inset-0 z-0 scale-110 group-hover:scale-100 transition-transform duration-1000">
                   <img src={tile.revealSrc} alt="Interior" className="w-full h-full object-cover grayscale-[30%]" />
                   <div className="absolute inset-0 bg-[#DCC7A1]/20 mix-blend-overlay" />
                 </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* 6. COUTURE AMENITIES - Lookbook */}
      <section id="amenities" className="py-24 md:py-32 bg-[#FAF7F2]">
        <div className="px-6 md:px-12 max-w-[1800px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-16">
            <div className="lg:col-span-4 flex flex-col justify-center">
               <h2 className="text-4xl md:text-6xl font-heading mb-8">
                 Couture <br/> <span className="text-[#DCC7A1] italic font-serif-accent">Amenities</span>
               </h2>
               <p className="text-gray-600 leading-relaxed mb-12 font-light">
                 A lifestyle curated with the grace and indulgence of haute couture. From private perfume libraries to fashion concierges.
               </p>
               <div className="flex gap-4">
                  <div className="w-12 h-px bg-black mt-3"></div>
                  <span className="text-xs font-bold uppercase tracking-widest">A Life Tailored for Elegance</span>
               </div>
            </div>
            
            <div className="lg:col-span-8">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {AMENITIES.slice(0, 4).map((amenity, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      viewport={{ once: true }}
                      className="group relative h-[300px] overflow-hidden"
                    >
                      <img src={amenity.image} alt={amenity.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
                      <div className="absolute bottom-0 left-0 p-8 w-full">
                        <div className="flex items-center gap-4 mb-3 text-white">
                           <amenity.icon size={20} className="text-[#DCC7A1]" />
                           <h4 className="text-xl font-heading">{amenity.title}</h4>
                        </div>
                        <p className="text-white/80 text-sm font-light max-w-[80%] transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                          {amenity.desc}
                        </p>
                      </div>
                    </motion.div>
                  ))}
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PRESTIGE MANIFESTO */}
      <section className="py-40 px-6 bg-black text-white flex flex-col items-center justify-center text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>
        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1.5 }}
           className="z-10"
        >
          <div className="space-y-4 font-heading text-2xl md:text-5xl leading-tight opacity-90">
             <motion.p initial={{opacity: 0, y: 20}} whileInView={{opacity: 1, y: 0}} transition={{delay: 0.2, duration: 1}}>Architecture is our Fabric.</motion.p>
             <motion.p initial={{opacity: 0, y: 20}} whileInView={{opacity: 1, y: 0}} transition={{delay: 0.6, duration: 1}}>Light is our Thread.</motion.p>
             <motion.p initial={{opacity: 0, y: 20}} whileInView={{opacity: 1, y: 0}} transition={{delay: 1.0, duration: 1}} className="text-[#DCC7A1] italic font-serif-accent">Elegance is our Craft.</motion.p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 2.0, duration: 1.5 }}
            className="mt-20 border-t border-white/20 pt-10 max-w-2xl mx-auto"
          >
            <p className="font-serif-accent italic text-xl md:text-2xl text-gray-400">
              "We do not build homes — we tailor them."
            </p>
            <p className="text-[10px] uppercase tracking-[0.3em] mt-4 text-[#DCC7A1]">The Prestige Manifesto</p>
          </motion.div>
        </motion.div>
      </section>

      {/* 8. PRIVATE APPOINTMENT */}
      <section id="contact" className="py-24 md:py-32 px-6 bg-[#FAF7F2] border-t border-[#DCC7A1]/20">
        <div className="max-w-3xl mx-auto bg-[#FAF7F2] p-8 md:p-12 border border-[#DCC7A1] relative">
          {/* Gold Foil Corner Accents */}
          <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-[#DCC7A1]" />
          <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-[#DCC7A1]" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 border-[#DCC7A1]" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-[#DCC7A1]" />

          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading mb-4 text-[#1a1a1a]">Votre Consultation Privée</h2>
            <div className="w-16 h-px bg-[#DCC7A1] mx-auto mb-4" />
          </div>

          <form className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="group relative">
                <input type="text" placeholder=" " className="peer w-full border-b border-[#DCC7A1]/30 py-2 focus:border-[#DCC7A1] outline-none bg-transparent transition-colors font-serif-accent text-xl text-[#1a1a1a]" />
                <label className="absolute left-0 top-2 text-[10px] uppercase tracking-widest text-gray-400 peer-focus:-top-4 peer-focus:text-[#DCC7A1] transition-all peer-not-placeholder-shown:-top-4">Nom (Name)</label>
              </div>
              <div className="group relative">
                <input type="email" placeholder=" " className="peer w-full border-b border-[#DCC7A1]/30 py-2 focus:border-[#DCC7A1] outline-none bg-transparent transition-colors font-serif-accent text-xl text-[#1a1a1a]" />
                <label className="absolute left-0 top-2 text-[10px] uppercase tracking-widest text-gray-400 peer-focus:-top-4 peer-focus:text-[#DCC7A1] transition-all peer-not-placeholder-shown:-top-4">Email</label>
              </div>
            </div>
            
            <div className="space-y-4">
              <label className="text-[10px] uppercase tracking-widest text-gray-400">Préférence de Collection</label>
              <div className="flex flex-wrap gap-4">
                {['Haute Couture', 'Prêt-à-Vivre', 'Éditions Limitées'].map((opt) => (
                  <label key={opt} className="flex items-center cursor-pointer gap-2">
                    <input type="radio" name="collection" className="accent-[#DCC7A1] w-4 h-4" />
                    <span className="font-serif-accent text-lg">{opt}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="group relative">
               <textarea rows={2} placeholder=" " className="peer w-full border-b border-[#DCC7A1]/30 py-2 focus:border-[#DCC7A1] outline-none bg-transparent transition-colors font-serif-accent text-xl text-[#1a1a1a] resize-none"></textarea>
               <label className="absolute left-0 top-2 text-[10px] uppercase tracking-widest text-gray-400 peer-focus:-top-4 peer-focus:text-[#DCC7A1] transition-all peer-not-placeholder-shown:-top-4">Message</label>
            </div>

            <div className="pt-8 text-center">
              <button className="bg-[#1a1a1a] text-white px-12 py-4 text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-[#DCC7A1] hover:text-[#1a1a1a] transition-all duration-500" data-hover="true">
                Réserver Une Consultation
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 9. FOOTER - Parisian Signature */}
      <footer className="bg-black text-[#FAF7F2] py-20 border-t border-[#DCC7A1]/20">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="flex flex-col gap-6 max-w-md">
            <div className="font-heading text-3xl tracking-widest">PRESTIGE</div>
            <p className="text-[10px] text-[#DCC7A1] uppercase tracking-[0.2em]">Maison d’Architecture Parisienne Depuis 2025</p>
            <p className="text-gray-500 font-serif-accent italic text-sm">
              14 Avenue Montaigne, 75008 Paris<br/>
              By Appointment Only
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-12 md:gap-24 text-[10px] uppercase tracking-widest font-bold">
            <div className="flex flex-col gap-4">
              <span className="text-[#DCC7A1] mb-2">Maison</span>
              <a href="#" className="hover:text-[#DCC7A1] transition-colors">Philosophy</a>
              <a href="#" className="hover:text-[#DCC7A1] transition-colors">Atelier</a>
              <a href="#" className="hover:text-[#DCC7A1] transition-colors">Careers</a>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-[#DCC7A1] mb-2">Connect</span>
              <a href="#" className="hover:text-[#DCC7A1] transition-colors">Instagram</a>
              <a href="#" className="hover:text-[#DCC7A1] transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-[#DCC7A1] transition-colors">Press</a>
            </div>
          </div>
        </div>
        <div className="mt-20 text-center text-[10px] text-gray-700 uppercase tracking-widest">
           © 2025 Prestige. All Rights Reserved.
        </div>
      </footer>

      {/* Collection Detail Modal */}
      <AnimatePresence>
        {activeCollection && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCollection(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center p-0 md:p-8 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FAF7F2] w-full max-w-7xl h-full md:h-[85vh] overflow-y-auto flex flex-col md:flex-row shadow-2xl overflow-hidden"
            >
              <div className="w-full md:w-1/2 h-[40vh] md:h-full relative">
                <img src={activeCollection.image} alt={activeCollection.title} className="w-full h-full object-cover" />
                <button 
                  onClick={() => setActiveCollection(null)}
                  className="absolute top-6 left-6 p-2 bg-white/90 text-black md:hidden rounded-full"
                >
                  <X size={20} />
                </button>
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent md:hidden">
                   <h2 className="text-3xl font-heading text-white">{activeCollection.title}</h2>
                </div>
              </div>
              
              <div className="w-full md:w-1/2 p-8 md:p-20 flex flex-col justify-center bg-[#FAF7F2] relative">
                 <button onClick={() => setActiveCollection(null)} className="absolute top-8 right-8 hidden md:block hover:rotate-90 transition-transform p-2 border border-black/10 rounded-full">
                    <X className="w-5 h-5 text-black" />
                 </button>

                 <span className="text-[#DCC7A1] uppercase tracking-[0.2em] text-[10px] font-bold mb-4">
                   {activeCollection.category}
                 </span>
                 
                 <h2 className="text-4xl md:text-6xl font-heading mb-6 text-[#1a1a1a] hidden md:block leading-none">{activeCollection.title}</h2>
                 
                 <div className="w-12 h-px bg-black mb-8"></div>
                 
                 <p className="text-2xl md:text-3xl font-serif-accent italic text-[#6b5c41] mb-8">{activeCollection.price}</p>
                 
                 <p className="text-gray-600 font-light leading-relaxed mb-12 text-lg font-serif-accent">
                   {activeCollection.description}
                 </p>

                 <div className="space-y-6 mb-12 bg-white/50 p-8 border border-[#DCC7A1]/20">
                   <h4 className="text-[10px] uppercase tracking-widest text-black font-bold mb-4">Couture Features</h4>
                   <ul className="grid grid-cols-1 gap-4">
                     {activeCollection.features.map((feature, i) => (
                       <li key={i} className="flex items-center gap-3 text-sm text-gray-600">
                         <Star className="w-3 h-3 text-[#DCC7A1]" /> 
                         <span className="uppercase tracking-wider text-xs">{feature}</span>
                       </li>
                     ))}
                   </ul>
                 </div>

                 <button className="bg-[#1a1a1a] text-white py-4 w-full text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-[#DCC7A1] hover:text-[#1a1a1a] transition-all duration-500" data-hover="true">
                   Request Private Viewing
                 </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
