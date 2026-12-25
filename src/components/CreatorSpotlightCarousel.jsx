'use client';

import React, { useState, useEffect } from 'react';
import { Users, BadgeCheck } from 'lucide-react';

const SPOTLIGHT_ITEMS = [
  {
    id: 'jethalal-das',
    handle: '@jethalal.das',
    title: 'Jethalal Das',
    subtitle: 'Gada Electronics owner & part-time campus legend. Food, vlogging & daily chaos.',
    image: '/images/jethalal.jpg',
    badge: '★ SPOTLIGHT',
    followers: '2.5K',
    verified: true,
    accent: 'from-[#881337]/90 via-[#881337]/25 to-transparent',
  },
  {
    id: 'campus-reels',
    handle: '@amity.reels',
    title: 'Campus Reels & Films',
    subtitle: 'Cinematic edits, fest recaps, and trending stories from Amity Kolkata.',
    image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=700&h=900&q=80',
    badge: 'FILM & REELS',
    followers: '4.1K',
    verified: false,
    accent: 'from-[#0F172A]/90 via-[#0F172A]/30 to-transparent',
  },
  {
    id: 'chai-chronicles',
    handle: '@chai.chronicles',
    title: 'Chai & Street Food',
    subtitle: 'Late-night tapri reviews, canteen hacks, and the best bites near Newtown.',
    image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&h=900&q=80',
    badge: 'FOOD & VLOGS',
    followers: '1.9K',
    verified: false,
    accent: 'from-[#7C2D12]/90 via-[#7C2D12]/30 to-transparent',
  },
  {
    id: 'indie-unplugged',
    handle: '@indie.unplugged',
    title: 'Indie & Acoustic Sessions',
    subtitle: 'Original covers, rooftop jams, and open-mic nights across campus.',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=700&h=900&q=80',
    badge: 'MUSIC',
    followers: '3.2K',
    verified: true,
    accent: 'from-[#1E1B4B]/90 via-[#1E1B4B]/30 to-transparent',
  },
];

export default function CreatorSpotlightCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = SPOTLIGHT_ITEMS.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4500);
    return () => clearInterval(timer);
  }, [total]);

  const activeItem = SPOTLIGHT_ITEMS[activeIndex];

  return (
    <div className="w-full flex flex-col items-center">
      {/* Carousel Stage */}
      <div className="relative w-full max-w-[1000px] h-[365px] sm:h-[430px] flex items-center justify-center overflow-x-clip px-2">
        {SPOTLIGHT_ITEMS.map((item, idx) => {
          let offset = idx - activeIndex;
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;

          const isCenter = offset === 0;
          const isLeft = offset === -1;
          const isRight = offset === 1;
          const isVisible = isCenter || isLeft || isRight;

          if (!isVisible) return null;

          const transformClass = isCenter
            ? 'translate-x-0 scale-100 z-20 opacity-100'
            : isLeft
              ? '-translate-x-[88%] sm:-translate-x-[108%] scale-[0.76] sm:scale-[0.82] z-10 opacity-45 hover:opacity-75 cursor-pointer'
              : 'translate-x-[88%] sm:translate-x-[108%] scale-[0.76] sm:scale-[0.82] z-10 opacity-45 hover:opacity-75 cursor-pointer';

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${item.title}`}
              className={`absolute w-[250px] sm:w-[300px] h-[335px] sm:h-[400px] rounded-[26px] overflow-hidden border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] text-left focus:outline-none ${
                isCenter
                  ? 'border-black/10 shadow-[0_24px_50px_-14px_rgba(136,19,55,0.28)]'
                  : 'border-black/5 shadow-lg'
              } ${transformClass}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-top"
              />
              {/* Bottom Gradient Scrim */}
              <div className={`absolute inset-0 bg-gradient-to-t ${item.accent}`} />

              {/* Top-left Pill Badge */}
              <span className="absolute top-3.5 left-3.5 bg-black/55 backdrop-blur-md text-[#FEF08A] font-sans text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-white/20">
                {item.badge}
              </span>

              {/* Bottom Overlay Content */}
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white">
                <p className="font-arc-display text-lg sm:text-xl font-black leading-tight flex items-center gap-1.5 drop-shadow-sm">
                  <span className="truncate">{item.handle}</span>
                  {item.verified && (
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/8358886.png"
                      alt="Verified"
                      className="w-4 h-4 shrink-0 inline-block"
                    />
                  )}
                </p>
                <div className="mt-1.5 inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md border border-white/25 px-2.5 py-0.5 rounded-full font-sans text-[11px] font-semibold">
                  <Users size={11} className="stroke-[2.5]" />
                  <span>{item.followers} followers</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Caption Under Active Card */}
      <div className="text-center max-w-md px-4 mt-4 min-h-[60px]">
        <h2 className="font-arc-display text-[#0F172A] text-xl sm:text-2xl font-black tracking-tight leading-tight">
          {activeItem.title}
        </h2>
        <p className="font-sans text-[#475569] text-xs sm:text-sm font-medium mt-1 leading-snug">
          {activeItem.subtitle}
        </p>
      </div>

      {/* Pill/Dot Pagination Indicators */}
      <div className="flex items-center justify-center gap-2 mt-4">
        {SPOTLIGHT_ITEMS.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                isActive ? 'w-7 bg-[#E11D48]' : 'w-1.5 bg-black/20 hover:bg-black/40'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
