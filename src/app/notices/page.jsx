'use client';

import React from 'react';
import { useApp } from '../../context/AppContext';
import Footer from '../../components/Footer';

export default function NoticesPage() {
  const { communityNotices } = useApp();

  return (
    <div className="bg-[#E11D48] min-h-screen text-[#0F172A] flex flex-col font-sans select-none selection:bg-[#FFFDF5] selection:text-[#E11D48]">

      {/* 1. Header Banner */}
      <section className="arc-grain-red text-white pt-3 sm:pt-8 pb-8 sm:pb-14 px-5 sm:px-12 relative overflow-hidden">
        <div className="max-w-2xl mx-auto text-center">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-white/75 mb-2.5">
            UPDATES &amp; DISPATCH · 2026
          </p>
          <h1 className="font-arc-display text-white text-3xl sm:text-5xl font-black mb-3 leading-[1.1] tracking-tight">
            Notices &amp; Updates
          </h1>
          <p className="text-white/85 text-sm sm:text-[15.5px] max-w-md mx-auto font-normal leading-relaxed">
            Events, clubs, Dhanda drops, ya koi bhi community update ✨ seedha Afterclass team se.
          </p>
        </div>

        <div className="scallop-bottom-cream"></div>
      </section>

      {/* 2. Connected Vertical Timeline Feed on Warm Cream */}
      <main className="bg-[#FFFDF5] flex-1 pt-6 sm:pt-10 pb-28 md:pb-16 px-4 sm:px-8">
        <div className="max-w-2xl mx-auto">

          {/* Connected Thread Items */}
          <div>
            {communityNotices.map((notice, idx) => {
              const isLast = idx === communityNotices.length - 1;
              // Parse "Dec 19, 2026" -> month: "DEC", day: "19"
              const dateMatch = (notice.date || '').match(/^([A-Za-z]+)\s+(\d+)/);
              const monthLabel = dateMatch ? dateMatch[1].toUpperCase() : '';
              const dayLabel = dateMatch ? dateMatch[2] : (notice.date || '');

              return (
                <article
                  key={notice.id}
                  className="group relative flex gap-4 sm:gap-6"
                >
                  {/* Left Rail: Rounded Date/Time Badge + S-Curved Dotted Connector */}
                  <div className="relative flex flex-col items-center shrink-0 w-[64px] sm:w-[70px]">
                    {/* Date & Time Pill Badge */}
                    <div className="relative z-10 mt-5 w-[62px] sm:w-[66px] rounded-[20px] bg-[#E11D48] text-white px-1.5 pt-2.5 pb-2 flex flex-col items-center justify-center text-center shadow-[0_6px_16px_rgba(225,29,72,0.22)] group-hover:scale-[1.03] transition-transform duration-200">
                      <span className="font-sans text-[22px] sm:text-[24px] font-bold leading-none tabular-nums">
                        {dayLabel}
                      </span>
                      {monthLabel && (
                        <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-white/95 leading-none mt-1 mb-2">
                          {monthLabel}
                        </span>
                      )}
                      {notice.timestamp && (
                        <span className="w-full font-sans text-[8.5px] font-semibold text-white bg-white/25 rounded-full px-1 py-1 leading-none tabular-nums whitespace-nowrap">
                          {notice.timestamp}
                        </span>
                      )}
                    </div>

                    {/* Detached S-curved dotted connector between date badges */}
                    {!isLast && (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 28 56"
                        preserveAspectRatio="none"
                        className="w-7 flex-1 min-h-[28px] my-2 text-[#E11D48]/35 pointer-events-none"
                        fill="none"
                      >
                        <path
                          d={
                            idx % 2 === 0
                              ? 'M14 2 C24 14, 4 42, 14 54'
                              : 'M14 2 C4 14, 24 42, 14 54'
                          }
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeDasharray="2 5"
                        />
                      </svg>
                    )}
                  </div>

                  {/* Post Content */}
                  <div className={`flex-1 min-w-0 py-6 ${!isLast ? 'border-b border-[#881337]/10' : ''}`}>
                    {/* Title + @afterclass Inline */}
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mb-1.5">
                      <h2 className="font-sans text-[16px] sm:text-[17px] font-bold text-[#0F172A] leading-snug tracking-[-0.015em] group-hover:text-[#881337] transition-colors">
                        {notice.title}
                      </h2>
                      <span className="font-sans text-[12.5px] font-medium text-[#64748B] shrink-0">
                        @afterclass
                      </span>
                    </div>

                    {/* Body Copy */}
                    <p className="font-sans text-[14.5px] sm:text-[15px] text-[#334155] leading-[1.6] mb-2.5 whitespace-pre-line max-w-[60ch]">
                      {notice.content}
                    </p>

                    {/* Minimal Hashtag */}
                    {notice.badge && (
                      <span className="inline-block font-sans text-[11px] font-semibold tracking-[0.04em] text-[#E11D48]/85">
                        #{notice.badge.toLowerCase().replace(/\s+/g, '')}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </main>

      <div className="hidden md:block">
        <Footer />
      </div>
    </div>
  );
}
