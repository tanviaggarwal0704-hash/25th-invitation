/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CountdownTime } from '../types';
import { Calendar } from 'lucide-react';

export default function CountdownTimer() {
  const targetDate = new Date('2026-06-28T18:00:00Z').getTime(); // Celebration starts June 28, 2026

  const calculateTimeLeft = (): CountdownTime => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((difference % (1000 * 60)) / 1000),
      isExpired: false,
    };
  };

  const [timeLeft, setTimeLeft] = useState<CountdownTime>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const timeBlocks = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div className="relative py-12 px-6 flex flex-col items-center justify-center select-none overflow-hidden max-w-xl mx-auto">
      {/* Background radial accent glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)] pointer-events-none" />

      {/* Luxury Heading block */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-8 relative z-10"
      >
        <div className="flex justify-center mb-3">
          <div className="p-2.5 rounded-full border border-gold/40 bg-royal-light/40 shadow-[0_0_15px_rgba(212,175,55,0.15)]">
            <Calendar className="w-5 h-5 text-gold animate-pulse-slow" />
          </div>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl text-gold-gradient tracking-wide mb-2 uppercase font-medium">
          Counting Down To The Celebration
        </h2>
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-3" />
      </motion.div>

      {/* Gold Luxury Blocks Container */}
      <div className="grid grid-cols-4 gap-3 sm:gap-4 w-full relative z-10">
        {timeBlocks.map((block, idx) => (
          <motion.div
            key={block.label}
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="flex flex-col items-center rounded-xl bg-gradient-to-b from-royal-blue/60 to-royal-dark/90 border border-gold/25 p-3 sm:p-5 shadow-[0_10px_25px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(212,175,55,0.1)] relative overflow-hidden"
          >
            {/* Top gold bar border */}
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent" />
            
            {/* The Number Container with flip effect anim */}
            <div className="relative font-serif text-2xl sm:text-4xl font-semibold text-gold-gradient tracking-tight h-10 sm:h-12 flex items-center justify-center">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={block.value}
                  initial={{ opacity: 0, y: -15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="font-serif block"
                >
                  {block.value.toString().padStart(2, '0')}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Label */}
            <div className="text-[9px] sm:text-[11px] text-ivory/60 uppercase tracking-[0.15em] font-sans font-light mt-2 text-center">
              {block.label}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.0, delay: 0.5 }}
        className="text-[11px] sm:text-xs text-gold/80 font-sans tracking-[0.25em] uppercase text-center mt-8 font-medium relative z-10 animate-pulse-slow"
      >
        A Day To Celebrate 25 Beautiful Years
      </motion.p>
    </div>
  );
}
