'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <div className="relative w-full overflow-hidden select-none">
      {/* Standalone Rectangular CTA Card */}
      <div className="bg-[#FFFDF5] px-4 sm:px-8 lg:px-14 xl:px-20 pt-4 pb-6 sm:pt-6 sm:pb-12">
        <div className="max-w-[88rem] mx-auto bg-white rounded-2xl sm:rounded-3xl border-2 border-[#881337] shadow-[4px_4px_0px_#881337] sm:shadow-[6px_6px_0px_#881337] p-4 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <div>
            <span className="inline-block font-arc-mono text-[9.5px] sm:text-[10px] font-black uppercase tracking-[0.18em] text-[#E11D48] mb-1">
              AFTERCLASS FOR AMITY
            </span>
            <h3 className="font-arc-display text-lg sm:text-2xl lg:text-3xl font-black tracking-tight text-[#881337] leading-tight">
              Got an event, creator page, or Dhanda?
            </h3>
          </div>
          <Link
            href="/profile"
            className="inline-flex items-center justify-center gap-1.5 shrink-0 bg-[#FEF08A] hover:bg-[#E11D48] text-[#881337] hover:text-white font-arc-mono text-[11px] sm:text-xs font-black uppercase tracking-wider px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl border-2 border-[#881337] shadow-[3px_3px_0px_#881337] hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#881337] transition-all cursor-pointer w-fit"
          >
            <span>List it free</span>
            <ArrowUpRight size={14} className="stroke-[2.8]" />
          </Link>
        </div>
      </div>

      <footer className="arc-grain-red text-white pt-8 sm:pt-16 pb-24 md:pb-14 px-4 sm:px-8 lg:px-14 xl:px-20 relative overflow-hidden">
        {/* Blended Dot-Grid Pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(rgba(254, 240, 138, 0.7) 1.25px, transparent 1.25px)',
            backgroundSize: '20px 20px',
            maskImage: 'radial-gradient(ellipse 90% 80% at 85% 90%, black 20%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 90% 80% at 85% 90%, black 20%, transparent 75%)',
          }}
        />
        {/* Subtle Diagonal Stripe Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'repeating-linear-gradient(-45deg, #FEF08A 0px, #FEF08A 1px, transparent 1px, transparent 14px)',
            maskImage: 'linear-gradient(to right, black 0%, transparent 55%)',
            WebkitMaskImage: 'linear-gradient(to right, black 0%, transparent 55%)',
          }}
        />
        {/* Subtle decorative background glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#FEF08A]/10 blur-3xl"
        />

        <div className="max-w-[88rem] mx-auto relative z-10">
          {/* Main Grid: Navigation + Brand */}
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 sm:gap-10 lg:gap-10 xl:gap-16">
            {/* Left Navigation Matrix */}
            <div className="grid grid-cols-2 sm:flex sm:flex-nowrap items-start gap-x-6 gap-y-5 sm:gap-12 lg:gap-10 xl:gap-16 w-full lg:w-auto shrink-0">
              {/* Column 1: COMMUNITY */}
              <div>
                <h4 className="font-arc-mono text-[11px] sm:text-xs font-black text-[#FEF08A] uppercase tracking-[0.2em] mb-3 sm:mb-5">
                  COMMUNITY
                </h4>
                <ul className="space-y-2.5 sm:space-y-3 font-sans text-sm sm:text-[15px] text-white/90 font-semibold">
                  <li>
                    <Link href="/events" className="hover:text-[#FEF08A] transition-colors">
                      Events
                    </Link>
                  </li>
                  <li>
                    <Link href="/creators" className="hover:text-[#FEF08A] transition-colors">
                      Creators
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/dhanda"
                      className="hover:text-[#FEF08A] transition-colors whitespace-nowrap inline-flex items-center gap-1"
                    >
                      <span>Dhanda</span>
                      <span>💸</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/notices" className="hover:text-[#FEF08A] transition-colors">
                      Notices
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 2: RESOURCES */}
              <div>
                <h4 className="font-arc-mono text-[11px] sm:text-xs font-black text-[#FEF08A] uppercase tracking-[0.2em] mb-3 sm:mb-5">
                  RESOURCES
                </h4>
                <ul className="space-y-2.5 sm:space-y-3 font-sans text-sm sm:text-[15px] text-white/90 font-semibold">
                  <li>
                    <Link href="/profile" className="hover:text-[#FEF08A] transition-colors">
                      Submit Profile
                    </Link>
                  </li>
                  <li>
                    <Link href="/notices" className="hover:text-[#FEF08A] transition-colors">
                      Help
                    </Link>
                  </li>
                  <li>
                    <Link href="/developers" className="hover:text-[#FEF08A] transition-colors">
                      Developers
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 3: FOLLOW */}
              <div className="col-span-2 sm:col-span-1">
                <h4 className="font-arc-mono text-[11px] sm:text-xs font-black text-[#FEF08A] uppercase tracking-[0.2em] mb-3 sm:mb-5">
                  FOLLOW
                </h4>
                <div className="flex items-center gap-3 pt-0.5">
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="X"
                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#FEF08A] text-white hover:text-[#881337] border border-white/20 hover:border-[#881337] flex items-center justify-center transition-all hover:-translate-y-0.5 shadow-sm"
                  >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>

                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#FEF08A] text-white hover:text-[#881337] border border-white/20 hover:border-[#881337] flex items-center justify-center transition-all hover:-translate-y-0.5 shadow-sm"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </a>

                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="YouTube"
                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#FEF08A] text-white hover:text-[#881337] border border-white/20 hover:border-[#881337] flex items-center justify-center transition-all hover:-translate-y-0.5 shadow-sm"
                  >
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Brand Section */}
            <div className="flex flex-col items-start lg:items-end w-full lg:w-auto min-w-0">
              <Link href="/" className="group mb-1 sm:mb-1.5 block max-w-full">
                <span className="font-arc-display text-4xl sm:text-5xl lg:text-6xl xl:text-[80px] text-white font-extrabold tracking-tight hover:opacity-95 transition-opacity leading-none block">
                  afterclass
                </span>
              </Link>

              <a
                href="https://wyrcan.io"
                target="_blank"
                rel="noopener noreferrer"
                className="font-arc-mono text-sm sm:text-base font-bold text-white/85 hover:text-[#FEF08A] transition-colors mb-3 tracking-wider inline-flex items-center gap-1"
              >
                <span>by wyrcan.io</span>
                <ArrowUpRight size={14} className="stroke-[2.5]" />
              </a>

              <span className="font-arc-mono text-[10px] sm:text-[11px] font-black uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#881337] bg-[#FEF08A] px-3.5 sm:px-4 py-1.5 rounded-full border-2 border-[#881337] shadow-[3px_3px_0px_#881337] whitespace-nowrap">
                MADE WITH <span className="text-[#E11D48]">♥</span> FOR AMITY BY AMITIANS
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
