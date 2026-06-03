/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight, Sparkles, Film } from 'lucide-react';
import couplePortraitImg from '../assets/images/couple_portrait_1780511310830.png';

interface TimelineCard {
  year: string;
  title: string;
  caption: string;
  image: string;
}

export default function JourneyTimeline() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const cards: TimelineCard[] = [
    {
      year: '2001',
      title: 'The Sacred Wedding Day',
      caption: 'Two souls united under sacred vows. The breathtaking beginning of an enduring royal journey built on eternal love.',
      image: 'https://picsum.photos/seed/hinduwedding/800/600',
    },
    {
      year: '2006',
      title: 'Our Early Years Together',
      caption: 'Nurturing trust and painting beautiful dreams. Savoring the quiet warmth of cozy evenings and countless hearty laughs.',
      image: 'https://picsum.photos/seed/couplehappy/800/600',
    },
    {
      year: '2012',
      title: 'Blossoming Family Milestones',
      caption: 'The golden laughter of children filled our hallways. Every step a celebration, every milestone a treasured core memory.',
      image: 'https://picsum.photos/seed/familywarm/800/600',
    },
    {
      year: '2019',
      title: 'Cherished Memories & Travels',
      caption: 'Wandering through peaceful vistas and creating sweet stories in foreign skies. Growing together side-by-side.',
      image: 'https://picsum.photos/seed/vacationjoy/800/600',
    },
    {
      year: '2026',
      title: '25 Years of Silver Togetherness',
      caption: 'Ashok & Mamta. Holding hands across twenty-five years of shared trust, beautiful laughter, and endless devotion.',
      image: couplePortraitImg,
    },
  ];

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative py-12 px-4 select-none overflow-hidden bg-gradient-to-b from-royal-blue via-royal-dark to-royal-blue">
      {/* Background radial accent glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)] pointer-events-none" />

      {/* Heading block */}
      <div className="max-w-xl mx-auto text-center mb-8 relative z-10">
        <div className="flex justify-center mb-2">
          <div className="p-2.5 rounded-full border border-gold/30 bg-royal-light/30 shadow-[0_0_12px_rgba(212,175,55,0.15)]">
            <Film className="w-5 h-5 text-gold animate-float" />
          </div>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl text-gold-gradient tracking-wide mb-1 uppercase font-medium">
          Our Journey
        </h2>
        <p className="text-[10px] text-ivory/50 font-sans uppercase tracking-[0.25em] mb-2">
          Twenty-Five Years Through The Lens
        </p>
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto" />
      </div>

      {/* Navigation Controls */}
      <div className="absolute top-1/2 left-2 right-2 -translate-y-1/2 z-20 hidden md:flex justify-between pointer-events-none">
        <button
          onClick={scrollLeft}
          className="w-10 h-10 rounded-full bg-royal-dark/90 text-gold border border-gold/30 flex items-center justify-center cursor-pointer pointer-events-auto hover:bg-gold hover:text-royal-dark transition-all duration-300"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={scrollRight}
          className="w-10 h-10 rounded-full bg-royal-dark/90 text-gold border border-gold/30 flex items-center justify-center cursor-pointer pointer-events-auto hover:bg-gold hover:text-royal-dark transition-all duration-300"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Scrollable Horizontal Rail */}
      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory px-4 md:px-12 py-6 no-scrollbar touch-pan-x"
        style={{ scrollBehavior: 'smooth' }}
      >
        {cards.map((card, idx) => (
          <motion.div
            key={card.year}
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: idx * 0.1 }}
            className="flex-shrink-0 w-[290px] sm:w-[340px] snap-center rounded-2xl bg-gradient-to-b from-royal-blue/90 to-royal-dark border border-gold/20 p-4 shadow-[0_12px_30px_rgba(0,0,0,0.5)] relative flex flex-col justify-between"
          >
            {/* Year Stamp */}
            <div className="absolute top-6 left-6 z-20 px-3 py-1 rounded-full bg-gold-dark/80 backdrop-blur-md text-gold-light border border-gold-light/20 font-serif font-semibold text-xs tracking-wider">
              {card.year}
            </div>

            {/* Cinematic Card Frame */}
            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden mb-4 border border-gold/10 group shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]">
              {/* Ken Burns zooming wrapper */}
              <div className="w-full h-full overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-10000 ease-out transform scale-100 group-hover:scale-115 animate-pulse-slow"
                  style={{ animationDuration: '4s', imageRendering: 'auto' }}
                />
              </div>

              {/* Classic Film strip edge overlay decoration */}
              <div className="absolute inset-y-0 left-0 w-2.5 flex flex-col justify-around bg-royal-dark/90 py-2 border-r border-gold/10">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 bg-gold/15 rounded-sm border border-gold/10" />
                ))}
              </div>
              <div className="absolute inset-y-0 right-0 w-2.5 flex flex-col justify-around bg-royal-dark/90 py-2 border-l border-gold/10">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 bg-gold/15 rounded-sm border border-gold/10" />
                ))}
              </div>

              {/* Soft Golden spotlight vignette gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-royal-dark via-transparent to-transparent opacity-80" />
            </div>

            {/* Text description details */}
            <div className="flex flex-col flex-grow">
              <div className="flex items-center gap-1.5 mb-1.5">
                <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse" />
                <h3 className="font-serif text-lg font-medium text-gold-gradient tracking-wide">
                  {card.title}
                </h3>
              </div>
              <p className="text-xs sm:text-[13px] text-ivory/70 font-sans leading-relaxed font-light">
                {card.caption}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Swipe/Scroll Help Indicator for mobile scroll */}
      <div className="text-center mt-3 text-[10px] text-gold/50 uppercase tracking-[0.15em] animate-pulse">
        Swipe to relive the full journey ↔
      </div>
    </div>
  );
}
