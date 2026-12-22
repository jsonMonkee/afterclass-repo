'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Coins, 
  Sparkles, 
  ArrowRight,
  TrendingUp,
  Store,
  Layers,
  Plus,
  PlusCircle,
  ArrowDown
} from 'lucide-react';
import { studentBusinesses as fallbackBusinesses } from '../../data/amityData';
import { afterclassApi } from '../../lib/api';
import Footer from '../../components/Footer';
import DhandaCard from '../../components/DhandaCard';

export default function DhandaPage() {
  const [businessesList, setBusinessesList] = useState(fallbackBusinesses);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let active = true;
    afterclassApi.getDhandaListings()
      .then((res) => {
        if (!active || !res?.data?.length) return;
        const mapped = res.data.map((item) => {
          const fallbackMatch = fallbackBusinesses.find((f) => f.id === item.id);
          return {
            id: item.id,
            name: item.title || item.name || fallbackMatch?.name || 'Campus Venture',
            founder: item.sellerName || item.seller_name || fallbackMatch?.founder || 'Amity Student',
            businessType: fallbackMatch?.businessType || item.category || 'Student Venture',
            category: item.category || fallbackMatch?.category || 'Student Business',
            badge: item.badge || fallbackMatch?.badge || 'VERIFIED',
            icon: fallbackMatch?.icon || '💼',
            tagline: item.description || fallbackMatch?.tagline || '',
            description: item.description || fallbackMatch?.tagline || '',
            priceRange: fallbackMatch?.priceRange || (item.price ? `₹${item.price}` : item.priceUnit || 'Contact'),
            instagram: fallbackMatch?.instagram || '',
            website: item.websiteUrl || item.website_url || fallbackMatch?.website || '',
            phone: item.contactNumber || item.contact_number || fallbackMatch?.phone || '',
            image: item.imageUrl || item.image_url || fallbackMatch?.image || '',
            logo: fallbackMatch?.logo || item.imageUrl || item.image_url || '',
            verified: Boolean(item.verifiedStudent ?? item.verified_student ?? true),
          };
        });
        setBusinessesList(mapped);
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  const categories = ['All', ...Array.from(new Set(businessesList.map(b => b.category).filter(Boolean)))];

  const filteredBusinesses = businessesList.filter(biz => {
    const matchesCat = selectedCategory === 'All' || biz.category.toLowerCase().includes(selectedCategory.toLowerCase());
    const matchesQuery = !searchQuery || 
                         biz.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         biz.founder.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         biz.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="bg-[#E11D48] min-h-screen text-[#000000] flex flex-col font-sans select-none selection:bg-[#FFFDF5] selection:text-[#E11D48]">
      
      {/* 1. HERO SECTION */}
      <section className="arc-grain-red text-white pb-9 sm:pb-16 relative overflow-hidden">
        {/* Blended Dhanda Hero Background Image */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <img
            src="/images/dhanda-hero-bg.jpg"
            alt=""
            className="w-full h-full object-cover object-bottom opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#E11D48] via-[#E11D48]/65 to-[#E11D48]/90" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto pt-4 sm:pt-8 pb-5 sm:pb-12 text-center flex flex-col items-center px-4">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 bg-[#881337] px-3 py-1 sm:px-4 sm:py-1.5 rounded-full font-sans text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#FFFDF5] mb-2.5 sm:mb-4 border border-white/15">
            <Coins size={12} className="text-[#FEF08A]" />
            <span>CAMPUS VENTURES &amp; FREELANCERS</span>
          </div>

          {/* Headline */}
          <h1 className="font-arc-display text-white text-2xl sm:text-5xl md:text-[62px] leading-[1.08] max-w-4xl mb-2.5 sm:mb-6 font-black">
            “Student-Powered Businesses and Startups”
          </h1>

          {/* Subline */}
          <p className="text-white/95 text-[12.5px] sm:text-lg max-w-2xl mx-auto font-normal leading-snug sm:leading-relaxed mb-4 sm:mb-8">
            This community is for the people who want to showcase their businesses or promote their work and it&apos;s absolutely free for a limited period of time.
          </p>

          {/* Action CTAs (Side by Side on Mobile & Desktop) */}
          <div className="flex flex-nowrap items-center justify-center gap-2.5 sm:gap-4 w-full max-w-sm sm:max-w-none">
            <Link
              href="/profile"
              className="group flex-1 sm:flex-initial justify-center whitespace-nowrap bg-gradient-to-r from-[#FDE047] to-[#FACC15] hover:from-[#FEF08A] hover:to-[#FDE047] text-[#4C0519] text-[11px] sm:text-xs font-arc-display font-black uppercase tracking-wide px-3.5 sm:px-6 py-2.5 sm:py-3 rounded-2xl border-2 border-[#4C0519] shadow-[3px_3px_0px_#4C0519] -rotate-1 hover:rotate-0 hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:shadow-[1.5px_1.5px_0px_#4C0519] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all flex items-center gap-1.5"
            >
              <span className="text-sm leading-none group-hover:scale-125 transition-transform">🚀</span>
              <span>List Dhanda</span>
              <span className="bg-[#E11D48] text-white text-[8.5px] font-black px-1.5 py-0.5 rounded-md leading-none">
                FREE
              </span>
            </Link>

            <a
              href="#ventures"
              className="group flex-1 sm:flex-initial justify-center whitespace-nowrap bg-transparent hover:bg-white/10 text-white text-[11px] sm:text-xs font-arc-display font-black uppercase tracking-wide px-3.5 sm:px-6 py-2.5 sm:py-3 rounded-2xl border-2 border-white rotate-1 hover:rotate-0 transition-all flex items-center gap-1.5"
            >
              <span className="text-sm leading-none group-hover:scale-125 transition-transform">👀</span>
              <span>Explore Ventures</span>
            </a>
          </div>

        </div>

        <div className="scallop-bottom-cream"></div>
      </section>

      {/* 2. MAIN DIRECTORY OF STUDENT VENTURES ON WARM CREAM */}
      <div id="ventures" className="bg-[#FFFDF5] flex-1 py-10 sm:py-16 pb-28 md:pb-16 px-4 sm:px-12">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header & Filter Pills */}
          <div className="flex flex-col items-center text-center md:flex-row md:items-end md:text-left justify-between gap-4 sm:gap-6 pb-5 sm:pb-6 mb-7 sm:mb-10 border-b border-dashed border-[#881337]/20">
            {/* Clean Single-Line Handwriting Title */}
            <div className="relative inline-flex flex-col items-center md:items-start shrink-0">
              <div className="relative inline-flex items-start">
                {/* Soft yellow brush stroke behind the baseline */}
                <span
                  aria-hidden="true"
                  className="absolute -inset-x-1.5 bottom-1 h-3.5 sm:h-4 bg-[#FEF08A] -rotate-1 rounded-sm pointer-events-none"
                />
                <h2 className="relative z-10 font-handwriting text-5xl sm:text-[54px] text-[#881337] font-bold leading-none tracking-tight whitespace-nowrap">
                  Dhanda Ghat
                </h2>
                <svg
                  aria-hidden="true"
                  className="relative z-10 w-4 h-4 text-[#E11D48] -mt-1 -ml-0.5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2l2.1 7.4L21.5 12l-7.4 2.6L12 22l-2.1-7.4L2.5 12l7.4-2.6L12 2z" />
                </svg>
              </div>

              {/* Tight hand-drawn wavy underline */}
              <svg
                aria-hidden="true"
                viewBox="0 0 220 12"
                fill="none"
                className="w-full h-2.5 mt-0.5 text-[#E11D48]"
              >
                <path
                  d="M2 7 C 32 2, 62 11, 96 5 C 130 1, 162 10, 194 4 C 206 2, 214 5, 218 4"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Single-Row Scrollable Category Filter Pills */}
            <div className="w-full md:w-auto flex flex-nowrap items-center md:justify-end gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-1 md:pb-0">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 whitespace-nowrap px-3.5 py-1.5 rounded-full font-sans text-xs font-bold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#E11D48] text-white shadow-sm'
                      : 'bg-white border border-black/10 text-[#71717A] hover:border-[#E11D48] hover:text-[#E11D48]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Dhanda Cards Grid (4 per row on desktop) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredBusinesses.map(biz => (
              <DhandaCard 
                key={biz.id}
                business={biz}
              />
            ))}

            {/* List Your Own Dhanda Card */}
            <Link
              href="/profile?type=dhanda"
              className="group min-h-[340px] rounded-[28px] border-2 border-dashed border-[#881337]/40 hover:border-[#E11D48] bg-white/70 hover:bg-[#FFF1F2]/60 flex flex-col items-center justify-center p-8 text-center transition-all duration-200 hover:shadow-[6px_6px_0px_#881337] hover:-translate-y-1 cursor-pointer"
            >
              <div className="w-16 h-16 rounded-full bg-[#FEF08A] border-2 border-[#881337] shadow-[3px_3px_0px_#881337] flex items-center justify-center text-[#881337] group-hover:scale-110 transition-transform mb-4">
                <Plus size={28} className="stroke-[2.5]" />
              </div>
              <h3 className="font-arc-display text-xl font-black text-[#881337] mb-1.5">
                List your own Dhanda
              </h3>
              <p className="font-sans text-xs font-medium text-[#475569] max-w-[220px]">
                Running a startup, bakery, thrift, or service? Submit it from your profile.
              </p>
            </Link>
          </div>

          {/* Promotion Callout Banner */}
          <div className="mt-20 bg-[#0D0F14] text-white rounded-[36px] p-8 sm:p-12 border-2 border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.5)] relative overflow-hidden flex flex-col items-center text-center gap-6">
            {/* Blended Hostel & Map Pin Background Image */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <img
                src="/images/hostel-card-bg.jpg"
                alt=""
                className="w-full h-full object-cover object-center opacity-65"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F14]/85 via-[#0D0F14]/45 to-[#0D0F14]/75" />
            </div>

            <div className="relative z-10 inline-flex items-center gap-2 bg-white/10 backdrop-blur-xs text-[#FEF08A] border border-white/15 px-4 py-1 rounded-full font-arc-mono text-xs uppercase tracking-wider">
              <span>💰</span>
              <span>EARLY LAUNCH OFFER</span>
            </div>

            <h3 className="relative z-10 font-arc-display text-2xl sm:text-4xl text-white font-black tracking-tight max-w-2xl drop-shadow-sm">
              Hostel se dhanda chalate ho? Put it on the map.
            </h3>

            <p className="relative z-10 font-sans text-sm sm:text-base text-white/90 leading-relaxed font-medium max-w-xl">
              Graphic design, homemade cakes, fashion thrifting, coding projects ya campus photography 🚀 register your venture today for free before promotion slots fill up.
            </p>

            <Link
              href="/profile?type=dhanda"
              className="relative z-10 inline-flex items-center justify-center gap-3 bg-[#E11D48] hover:bg-[#BE123C] text-white font-arc-display font-black text-sm uppercase tracking-wide px-8 py-4 rounded-full shadow-lg transition-all duration-200 hover:scale-105 active:scale-95"
            >
              <span>SUBMIT YOUR DHANDA PROFILE</span>
              <span>→</span>
            </Link>
          </div>

        </div>
      </div>

      <div className="hidden md:block">
        <Footer />
      </div>
    </div>
  );
}

