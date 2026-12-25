'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Mail } from 'lucide-react';
import BounceCards from '../../../components/BounceCards';

const BRAND_COLLAB_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=600&q=80',
    alt: 'Reel Shoutouts',
  },
  {
    src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80',
    alt: 'Event Coverage',
  },
  {
    src: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=600&q=80',
    alt: 'Brand Deals',
  },
];

export default function BrandsAndPrPage() {
  return (
    <div className="relative min-h-screen bg-[#FFFDF5] text-[#0F172A] font-sans select-none">
      {/* Red Scalloped Top Strip */}
      <div className="h-3 bg-[#E11D48] w-full" />
      <div
        aria-hidden="true"
        className="w-full h-[14px] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 10px 0px, #E11D48 10px, transparent 10.5px)',
          backgroundSize: '20px 14px',
          backgroundRepeat: 'repeat-x',
        }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-8 pt-6 pb-28">
        {/* Back Button Header (no navbar) */}
        <div className="flex items-center justify-between gap-4 mb-6 sm:mb-8">
          <Link
            href="/creators"
            className="inline-flex items-center gap-2 bg-white hover:bg-[#E0F2FE] text-[#0369A1] font-arc-display text-xs sm:text-sm font-bold px-4 py-2 rounded-2xl border-2 border-[#0369A1] shadow-[3px_3px_0px_#0369A1] hover:-translate-y-0.5 transition-all"
          >
            <ArrowLeft size={16} className="stroke-[2.5]" />
            <span>Back</span>
          </Link>
          <span className="font-arc-mono text-[10px] font-black uppercase tracking-widest text-[#0369A1] bg-[#E0F2FE] border border-[#0369A1]/30 px-3 py-1 rounded-full">
            Brands &amp; PR
          </span>
        </div>

        <div className="text-center mb-8">
          <h1 className="font-arc-display text-3xl sm:text-4xl font-black text-[#0F172A] tracking-tight">
            Brands &amp;{' '}
            <span
              className="text-[#0284C7] font-bold text-[1.2em] leading-none"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              PR Collabs
            </span>
          </h1>
          <p className="font-sans text-xs sm:text-sm text-[#475569] mt-1.5 max-w-md mx-auto">
            Partner with Amity Kolkata student creators for reels, launches, cafes, and campus campaigns.
          </p>
        </div>

        {/* Interactive BounceCards Fan (matching Home page) */}
        <div className="w-full flex flex-col items-center justify-center py-2 mb-8 overflow-visible">
          <BounceCards
            images={BRAND_COLLAB_IMAGES}
            containerWidth={460}
            containerHeight={260}
            cardSize={180}
            spread={90}
            rotation={10}
            arc={-10}
            pushDistance={120}
            hoverScale={1.08}
            bounciness={0.65}
            borderColor="#FFFDF5"
            radius={22}
            shadow
            enableHover
          />
          <div className="flex flex-wrap items-center justify-center gap-2 mt-2">
            {['Reel Shoutouts', 'Event Coverage', 'Brand Deals'].map((label) => (
              <span
                key={label}
                className="px-3 py-1 rounded-full bg-white border border-black/15 font-arc-display text-xs font-bold text-[#0F172A] shadow-xs"
              >
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[26px] border-2 border-[#0369A1] shadow-[5px_5px_0px_#0369A1] p-6 sm:p-8 text-center">
          <span className="inline-block font-arc-mono text-[10px] font-black uppercase tracking-widest bg-[#E0F2FE] text-[#0369A1] px-3 py-1 rounded-full border border-[#0369A1]/30 mb-3">
            Brands &amp; Creators PR
          </span>
          <h3 className="font-arc-display text-xl sm:text-2xl font-black text-[#0F172A]">
            Submit your PR request
          </h3>
          <p className="font-sans text-xs sm:text-sm text-[#475569] mt-1.5 mb-5 max-w-md mx-auto">
            Share your campaign, event, or shoutout details and we&apos;ll match you with the right Amity creators.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/profile?type=dhanda"
              className="inline-flex items-center gap-2 bg-[#E11D48] hover:bg-[#BE123C] text-white font-arc-display text-sm font-black px-7 py-3 rounded-2xl border-2 border-[#881337] shadow-[4px_4px_0px_#881337] hover:-translate-y-0.5 transition-all"
            >
              <span>Submit PR Request</span>
              <ArrowUpRight size={16} className="stroke-[2.6]" />
            </Link>
            <a
              href="mailto:theafterclasscommunity@gmail.com?subject=PR%20%2F%20Collab%20Request"
              className="inline-flex items-center gap-1.5 bg-[#E0F2FE] hover:bg-[#BAE6FD] text-[#0369A1] font-sans text-xs sm:text-sm font-bold px-5 py-3 rounded-2xl border-2 border-[#0369A1]/30 transition-colors"
            >
              <Mail size={15} className="stroke-[2.4]" />
              <span>theafterclasscommunity@gmail.com</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
