'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  ArrowRight, 
  Share2, 
  Check, 
  X, 
  Building2, 
  Phone, 
  ExternalLink,
  Sparkles,
  User,
  Tag
} from 'lucide-react';

const AVATAR_PATTERNS = [
  // 1. Diagonal Crimson & Gold Doodle Stripes
  {
    background: 'repeating-linear-gradient(45deg, #E11D48 0px, #E11D48 6px, #FEF08A 6px, #FEF08A 12px)'
  },
  // 2. Conic Sunburst (Zomato / Food warm vibe)
  {
    background: 'repeating-conic-gradient(from 0deg, #E11D48 0deg 20deg, #FB923C 20deg 40deg, #FEF08A 40deg 60deg)'
  },
  // 3. Electric Violet & Cyan Gradient
  {
    background: 'linear-gradient(135deg, #6366F1 0%, #EC4899 50%, #06B6D4 100%)'
  },
  // 4. Checker / Dotted Conic (Black & Cream)
  {
    background: 'repeating-conic-gradient(from 15deg, #0F172A 0deg 15deg, #FEF08A 15deg 30deg)'
  },
  // 5. Sunset Rose & Amber
  {
    background: 'linear-gradient(45deg, #F59E0B 0%, #E11D48 50%, #881337 100%)'
  },
  // 6. Fresh Emerald & Citrus Swirl (Swiggy / Herbal vibe)
  {
    background: 'repeating-conic-gradient(from 0deg, #10B981 0deg 24deg, #FEF08A 24deg 48deg, #FB923C 48deg 72deg)'
  }
];

export default function DhandaCard({ business }) {
  const [copied, setCopied] = useState(false);
  const [showExploreModal, setShowExploreModal] = useState(false);
  const [mounted, setMounted] = useState(false);

  const idNum = parseInt(String(business?.id || '').replace(/\D/g, ''), 10);
  const patternIndex = Number.isFinite(idNum) && idNum > 0
    ? (idNum - 1) % AVATAR_PATTERNS.length
    : 0;
  const avatarPatternStyle = AVATAR_PATTERNS[patternIndex];

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock body scrolling when Explore modal is open
  useEffect(() => {
    if (showExploreModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showExploreModal]);

  const handleShare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.origin + `/dhanda#${business.id}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div id={business.id} className="relative w-full h-full max-w-[360px] mx-auto group select-none">
      {/* Main Ticket / Coupon Stub Card with Scalloped Stamp Bottom */}
      <div className="relative h-full bg-white rounded-t-[22px] border-[2.5px] border-b-0 border-[#E11D48] shadow-[4px_0px_0px_#881337] flex flex-col font-arc-display transition-all duration-200 group-hover:-translate-y-1">
        {/* 1. TOP TICKET SECTION: Strict 16:9 Cover Banner + Logo + Info */}
        <div className="p-3.5 sm:p-4 pb-3 flex-1 flex flex-col items-center text-center">
          <div className="relative aspect-[16/9] w-full rounded-[14px] overflow-hidden bg-slate-100 border border-[#881337]/15 shrink-0">
            <img
              src={business.image}
              alt={business.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Share button */}
            <button
              onClick={handleShare}
              aria-label="Share business link"
              className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/95 backdrop-blur-md flex items-center justify-center text-[#E11D48] hover:bg-white shadow-sm cursor-pointer transition-transform hover:scale-110 active:scale-95"
            >
              {copied ? <Check size={14} className="text-emerald-600 stroke-[2.5]" /> : <Share2 size={14} className="stroke-[2.2]" />}
            </button>
          </div>

          {/* Centralized Circular DP: Unique patterned ring per card */}
          <div
            style={avatarPatternStyle}
            className="relative w-18 h-18 sm:w-20 sm:h-20 rounded-full p-[3.5px] shadow-[0_8px_20px_rgba(0,0,0,0.18)] -mt-10 sm:-mt-11 mb-2 z-20 transition-transform duration-300 group-hover:scale-105 shrink-0"
          >
            <div className="w-full h-full rounded-full border-[2.5px] border-white bg-white overflow-hidden flex items-center justify-center">
              {business.logo ? (
                <img
                  src={business.logo}
                  alt={business.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-2xl sm:text-3xl">{business.icon || '💼'}</span>
              )}
            </div>
          </div>

          {/* Category & Price Badges */}
          <div className="flex items-center justify-center gap-1.5 mb-1.5 max-w-full overflow-hidden">
            <span className="font-sans text-[10px] font-bold text-[#E11D48] uppercase tracking-wider bg-[#FFF1F2] px-2.5 py-0.5 rounded-full border border-[#FFE4E6] truncate max-w-[165px]">
              {business.category}
            </span>
            {business.priceRange && (
              <span className="font-sans text-[10px] font-bold text-[#475569] bg-slate-100 px-2.5 py-0.5 rounded-full shrink-0">
                {business.priceRange}
              </span>
            )}
          </div>

          {/* Startup Name (fixed single line) */}
          <h3 className="font-extrabold text-[19px] sm:text-[20px] text-[#000000] leading-snug truncate max-w-full group-hover:text-[#E11D48] transition-colors mb-0.5">
            {business.name}
          </h3>

          {/* Founder Line */}
          <p className="text-[#EA580C] text-xs font-bold flex items-center justify-center gap-1 mb-1.5 truncate max-w-full">
            <span>🚀</span>
            <span className="truncate">By {business.founder}</span>
          </p>

          {/* Tagline (locked 2-line min-height so every card aligns identically) */}
          <p className="font-sans text-xs text-[#475569] font-medium leading-snug line-clamp-2 min-h-[2.4em] px-1 max-w-[290px]">
            {business.tagline}
          </p>
        </div>

        {/* 2. PERFORATED TEAR LINE WITH PUNCHED SIDE NOTCHES */}
        <div className="relative flex items-center px-3">
          {/* Left semicircle notch */}
          <span
            aria-hidden="true"
            className="absolute -left-[13px] w-6 h-6 rounded-full bg-[#FFFDF5] border-r-[2.5px] border-[#E11D48] z-20"
          />
          {/* Dashed perforation line */}
          <div className="w-full border-t-2 border-dashed border-[#881337]/20" />
          {/* Right semicircle notch */}
          <span
            aria-hidden="true"
            className="absolute -right-[13px] w-6 h-6 rounded-full bg-[#FFFDF5] border-l-[2.5px] border-[#E11D48] z-20"
          />
        </div>

        {/* 3. BOTTOM TICKET STUB: Explore CTA */}
        <div className="p-3.5 sm:p-4 pt-3 flex items-center justify-between gap-2.5 mt-auto">
          <div className="min-w-0 text-left">
            <span className="block font-sans text-[9px] font-bold uppercase tracking-[0.14em] text-[#881337]/60">
              Campus Pass
            </span>
            <span className="block font-sans text-[11px] font-extrabold text-[#0F172A] truncate">
              {business.businessType || 'Student Venture'}
            </span>
          </div>

          <button
            onClick={() => setShowExploreModal(true)}
            className="shrink-0 bg-[#E11D48] hover:bg-[#BE123C] text-white font-arc-display font-extrabold text-[12.5px] tracking-wide py-2 px-5 rounded-xl border-2 border-[#881337] shadow-[3px_3px_0px_#881337] hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:shadow-[1.5px_1.5px_0px_#881337] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none flex items-center justify-center gap-1 transition-all duration-150 cursor-pointer select-none"
          >
            <span>Explore</span>
            <ArrowRight size={13} className="stroke-[2.8]" />
          </button>
        </div>

        {/* Scalloped / Stamp-Edge Bottom */}
        <div
          aria-hidden="true"
          className="absolute -bottom-[11px] -left-[2.5px] -right-[2.5px] h-[12px] pointer-events-none drop-shadow-[3px_3px_0px_#881337]"
          style={{
            backgroundRepeat: 'repeat-x',
            backgroundSize: '20px 12px',
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 12'%3E%3Cpath d='M0 0 H20 V2 C15 2, 15 10, 10 10 C5 10, 5 2, 0 2 Z' fill='%23FFFFFF' stroke='%23E11D48' stroke-width='2.2'/%3E%3Crect x='0' y='0' width='20' height='2.2' fill='%23FFFFFF'/%3E%3C/svg%3E\")"
          }}
        />
      </div>

      {/* ================= 4. EXPLORE MODAL: FULL BOARDING PASS / BAZAAR TICKET ================= */}
      {showExploreModal && mounted && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
          onClick={() => setShowExploreModal(false)}
        >
          <div
            className="relative w-full max-w-[390px] md:max-w-[820px] my-auto animate-nav-pop select-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Boarding Pass Container (Horizontal on desktop, Vertical on mobile) */}
            <div className="relative w-full bg-white rounded-t-[24px] md:rounded-[24px] border-[2.5px] border-b-0 md:border-b-[2.5px] border-[#E11D48] shadow-[6px_6px_0px_#881337] flex flex-col md:flex-row font-arc-display text-[#0F172A]">
              {/* Close Button */}
              <button
                onClick={() => setShowExploreModal(false)}
                className="absolute -top-3.5 -right-3.5 z-40 w-10 h-10 rounded-full bg-[#E11D48] hover:bg-[#BE123C] text-white flex items-center justify-center cursor-pointer transition-all hover:scale-105 active:scale-95 border-2 border-[#881337] shadow-[2px_2px_0px_#881337]"
                aria-label="Close"
              >
                <X size={17} className="stroke-[2.8]" />
              </button>

              {/* LEFT / TOP STUB: 16:9 Cover Photo + Logo + Identity */}
              <div className="relative w-full md:w-[44%] p-4 sm:p-5 flex flex-col items-center text-center justify-center shrink-0">
                <div className="relative aspect-[16/9] w-full rounded-[16px] border border-[#881337]/15 overflow-hidden bg-slate-100">
                  <img
                    src={business.image}
                    alt={business.name}
                    className="w-full h-full object-cover"
                  />
                  {business.badge && (
                    <span className="absolute top-2 left-2 font-sans text-[9.5px] font-black uppercase tracking-wider bg-[#FEF08A] text-[#881337] px-2.5 py-0.5 rounded-full border border-[#881337] shadow-xs">
                      {business.badge}
                    </span>
                  )}
                </div>

                {/* Overlapping Patterned Circular Logo */}
                <div
                  style={avatarPatternStyle}
                  className="relative w-18 h-18 sm:w-20 sm:h-20 rounded-full p-[3.5px] shadow-[0_8px_20px_rgba(0,0,0,0.18)] -mt-10 sm:-mt-11 mb-2 z-20 shrink-0"
                >
                  <div className="w-full h-full rounded-full border-[2.5px] border-white bg-white overflow-hidden flex items-center justify-center">
                    <img
                      src={business.logo || business.image}
                      alt={`${business.name} Logo`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <h3 className="font-arc-display font-black text-xl sm:text-2xl text-[#0F172A] leading-tight tracking-tight px-1">
                  {business.name}
                </h3>
                <p className="text-[#EA580C] text-xs font-bold mt-0.5 mb-2.5">
                  🚀 By {business.founder}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {business.category && (
                    <span className="font-sans text-[10px] font-bold text-[#E11D48] uppercase tracking-wider bg-[#FFF1F2] px-2.5 py-0.5 rounded-full border border-[#FFE4E6]">
                      {business.category}
                    </span>
                  )}
                  {business.priceRange && (
                    <span className="font-sans text-[10px] font-bold text-[#475569] bg-slate-100 px-2.5 py-0.5 rounded-full">
                      {business.priceRange}
                    </span>
                  )}
                </div>
              </div>

              {/* PERFORATED TEAR LINE WITH PUNCHED NOTCHES (Horizontal on mobile, Vertical on desktop) */}
              <div className="relative flex md:flex-col items-center justify-center px-3 md:px-0 md:py-3 shrink-0">
                {/* Mobile left notch */}
                <span
                  aria-hidden="true"
                  className="md:hidden absolute -left-[13px] w-6 h-6 rounded-full bg-[#1a1a1a] border-r-[2.5px] border-[#E11D48] z-20"
                />
                {/* Desktop top notch */}
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute -top-[13px] w-6 h-6 rounded-full bg-[#1a1a1a] border-b-[2.5px] border-[#E11D48] z-20"
                />

                {/* Dashed line */}
                <div className="w-full md:w-0 md:h-full border-t-2 md:border-t-0 md:border-l-2 border-dashed border-[#881337]/25" />

                {/* Mobile right notch */}
                <span
                  aria-hidden="true"
                  className="md:hidden absolute -right-[13px] w-6 h-6 rounded-full bg-[#1a1a1a] border-l-[2.5px] border-[#E11D48] z-20"
                />
                {/* Desktop bottom notch */}
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute -bottom-[13px] w-6 h-6 rounded-full bg-[#1a1a1a] border-t-[2.5px] border-[#E11D48] z-20"
                />
              </div>

              {/* RIGHT / BOTTOM STUB: Story + 2x2 Info + Direct Contact */}
              <div className="relative flex-1 p-4 sm:p-6 flex flex-col justify-between gap-4 text-left bg-[#FFFDF5] rounded-b-none md:rounded-r-[21.5px]">
                <div className="space-y-3.5">
                  <div>
                    <span className="inline-block font-sans text-[10px] font-black uppercase tracking-[0.16em] text-[#E11D48] mb-1">
                      Campus Pass · Details
                    </span>
                    <p className="font-sans text-[13px] sm:text-sm text-[#334155] font-medium leading-relaxed">
                      {business.description || business.tagline}
                    </p>
                  </div>

                  {/* Clean 2x2 Info Grid */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-white border border-[#881337]/15 rounded-xl p-2.5 flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-[#FFF1F2] text-[#E11D48] flex items-center justify-center shrink-0">
                        <User size={13} className="stroke-[2.4]" />
                      </div>
                      <div className="min-w-0">
                        <span className="block font-sans text-[9px] font-bold uppercase tracking-wider text-[#64748B]">Founder</span>
                        <span className="block font-sans text-[11.5px] font-bold text-[#0F172A] truncate">{business.founder}</span>
                      </div>
                    </div>

                    <div className="bg-white border border-[#881337]/15 rounded-xl p-2.5 flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-[#FFF1F2] text-[#E11D48] flex items-center justify-center shrink-0">
                        <Building2 size={13} className="stroke-[2.4]" />
                      </div>
                      <div className="min-w-0">
                        <span className="block font-sans text-[9px] font-bold uppercase tracking-wider text-[#64748B]">Type</span>
                        <span className="block font-sans text-[11.5px] font-bold text-[#0F172A] truncate">{business.businessType || 'Student Venture'}</span>
                      </div>
                    </div>

                    <div className="bg-white border border-[#881337]/15 rounded-xl p-2.5 flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-[#FEF9C3] text-[#881337] flex items-center justify-center shrink-0">
                        <Tag size={13} className="stroke-[2.4]" />
                      </div>
                      <div className="min-w-0">
                        <span className="block font-sans text-[9px] font-bold uppercase tracking-wider text-[#64748B]">Pricing</span>
                        <span className="block font-sans text-[11.5px] font-extrabold text-[#E11D48] truncate">{business.priceRange || 'Contact'}</span>
                      </div>
                    </div>

                    <div className="bg-white border border-[#881337]/15 rounded-xl p-2.5 flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-[#FFF1F2] text-[#E11D48] flex items-center justify-center shrink-0">
                        <Sparkles size={13} className="stroke-[2.4]" />
                      </div>
                      <div className="min-w-0">
                        <span className="block font-sans text-[9px] font-bold uppercase tracking-wider text-[#64748B]">Campus Hub</span>
                        <span className="block font-sans text-[11.5px] font-bold text-[#0F172A] truncate">Amity Kolkata</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Direct Contact Action Stub (Full IDs & numbers, proper icons) */}
                <div className="pt-3 border-t border-dashed border-[#881337]/20 space-y-2">
                  {/* Top Row: Instagram & Call (Full visible text, zero truncation) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {/* 1. Instagram */}
                    {business.instagram && (
                      <a
                        href={`https://instagram.com/${business.instagram.replace('@', '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 bg-white hover:bg-[#FFF1F2] text-[#0F172A] rounded-xl px-3 py-2.5 border-2 border-[#881337] shadow-[2px_2px_0px_#881337] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#881337] transition-all cursor-pointer"
                      >
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#FD5949] via-[#D6249F] to-[#285AEB] flex items-center justify-center text-white shrink-0">
                          <svg className="w-4.5 h-4.5 fill-white" viewBox="0 0 24 24">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                          </svg>
                        </div>
                        <div className="min-w-0">
                          <span className="block font-sans text-[9px] font-bold uppercase tracking-wider text-[#64748B]">Instagram</span>
                          <span className="block font-sans text-[12px] font-extrabold text-[#E11D48] whitespace-nowrap">{business.instagram}</span>
                        </div>
                      </a>
                    )}

                    {/* 2. Phone Call */}
                    {business.phone && (
                      <a
                        href={`tel:${business.phone.replace(/[^0-9+]/g, '')}`}
                        className="flex items-center gap-2.5 bg-white hover:bg-[#FEF08A]/40 text-[#0F172A] rounded-xl px-3 py-2.5 border-2 border-[#881337] shadow-[2px_2px_0px_#881337] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#881337] transition-all cursor-pointer"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#881337] flex items-center justify-center text-[#FEF08A] shrink-0">
                          <Phone size={16} className="stroke-[2.4]" />
                        </div>
                        <div className="min-w-0">
                          <span className="block font-sans text-[9px] font-bold uppercase tracking-wider text-[#64748B]">Call</span>
                          <span className="block font-sans text-[12px] font-extrabold text-[#0F172A] tabular-nums whitespace-nowrap">{business.phone}</span>
                        </div>
                      </a>
                    )}
                  </div>

                  {/* Bottom Row: Full-Width WhatsApp CTA */}
                  {business.phone && (
                    <a
                      href={`https://wa.me/${business.phone.replace(/[^0-9]/g, '')}?text=Hey!%20Saw%20${encodeURIComponent(business.name)}%20on%20Afterclass%20Dhanda.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-xl px-4 py-2.5 border-2 border-[#881337] shadow-[2px_2px_0px_#881337] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#881337] transition-all cursor-pointer font-sans text-[13px] font-extrabold"
                    >
                      <svg className="w-5 h-5 fill-white shrink-0" viewBox="0 0 24 24">
                        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.275.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.043.072.043.419-.101.824z"/>
                      </svg>
                      <span>Chat on WhatsApp</span>
                      <ArrowRight size={14} className="stroke-[2.8]" />
                    </a>
                  )}
                </div>
              </div>

              {/* Mobile Scalloped Stamp Bottom */}
              <div
                aria-hidden="true"
                className="md:hidden absolute -bottom-[11px] -left-[2.5px] -right-[2.5px] h-[12px] pointer-events-none"
                style={{
                  backgroundRepeat: 'repeat-x',
                  backgroundSize: '20px 12px',
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 12'%3E%3Cpath d='M0 0 H20 V2 C15 2, 15 10, 10 10 C5 10, 5 2, 0 2 Z' fill='%23FFFDF5' stroke='%23E11D48' stroke-width='2.2'/%3E%3Crect x='0' y='0' width='20' height='2.2' fill='%23FFFDF5'/%3E%3C/svg%3E\")"
                }}
              />
            </div>
          </div>
        </div>,
        document.body
      )}

    </div>
  );
}
