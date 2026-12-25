'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Users,
  Plus,
  Sparkles,
  Code2,
  Music,
  Rocket,
  Clapperboard,
  Camera,
  HeartHandshake,
  Megaphone,
  ArrowUpRight,
  Star,
  Mail,
} from 'lucide-react';
import { campusClubs as fallbackClubs } from '../../data/amityData';
import { afterclassApi } from '../../lib/api';
import { useApp } from '../../context/AppContext';
import Footer from '../../components/Footer';
import CreatorCard from '../../components/CreatorCard';

export default function ClubsPage() {
  const { searchQuery } = useApp();
  const [clubsList, setClubsList] = useState(fallbackClubs);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    let active = true;
    afterclassApi.getClubs()
      .then((res) => {
        if (!active || !res?.data?.length) return;
        const mapped = res.data.map((c) => ({
          id: c.id,
          name: c.name,
          tagline: c.tagline || '',
          category: c.category || 'Clubs',
          membersCount: c.membersCount ?? c.members_count ?? 0,
          lead: c.lead || '',
          verified: Boolean(c.verified),
          avatar: c.avatar || '✨',
          openRoles: c.openRoles || c.open_roles || '',
          tags: Array.isArray(c.tags) ? c.tags : [],
          image: c.image || '',
          instagram: c.instagram || '',
          description: c.description || '',
        }));
        setClubsList(mapped);
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  const categories = [
    { id: 'All', label: 'All', icon: Sparkles },
    { id: 'Coding and technology', label: 'Tech', icon: Code2 },
    { id: 'Music', label: 'Music', icon: Music },
    { id: 'Entrepreneurship', label: 'Startups', icon: Rocket },
    { id: 'Dance and performing arts', label: 'Dance', icon: Clapperboard },
    { id: 'Photography and media', label: 'Photo & Film', icon: Camera },
    { id: 'Social impact and volunteering', label: 'Impact', icon: HeartHandshake },
  ];

  return (
    <div className="bg-[#FFFDF5] min-h-screen text-[#0F172A] flex flex-col font-sans select-none selection:bg-[#E11D48] selection:text-[#FFFDF5]">
      {/* 1. OPENING HUB — CLEAN PASTEL BENTO DESIGN */}
      <section className="relative bg-[#FFFDF5] pt-12 sm:pt-16 pb-8 sm:pb-12 px-4 sm:px-8">
        {/* Red Scalloped Edge Hanging From Navbar */}
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 h-[14px] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 10px 0px, #E11D48 10px, transparent 10.5px)',
            backgroundSize: '20px 14px',
            backgroundRepeat: 'repeat-x',
          }}
        />

        <div className="max-w-5xl mx-auto">
          {/* Centered Header Row */}
          <div className="flex flex-col items-center text-center mb-7 sm:mb-9">
            <h1 className="font-arc-display text-3xl sm:text-5xl font-black text-[#0F172A] tracking-tight leading-tight">
              Creators{' '}
              <span
                className="text-[#E11D48] font-bold text-[1.22em] leading-none px-0.5"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                Hub
              </span>
            </h1>
            <p className="font-sans text-xs sm:text-sm font-medium text-[#475569] mt-1.5 max-w-md">
              Discover Amity creators, collaborate with brands, or get listed free.
            </p>
          </div>

          {/* 3-Card Minimal Flat Pastel Row (matches reference style) */}
          <div className="grid grid-cols-3 gap-3 sm:gap-5">
            {/* Card 1: Explore */}
            <Link
              href="/creators/explore"
              className="group bg-[#F1E8FF] hover:bg-[#E9DAFF] rounded-[22px] sm:rounded-[28px] p-4 sm:p-6 transition-all duration-200 flex flex-col items-start justify-between min-h-[128px] sm:min-h-[185px] shadow-[0_6px_20px_-8px_rgba(126,34,206,0.25)] hover:-translate-y-0.5 cursor-pointer"
            >
              <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white flex items-center justify-center text-[#7E22CE] shadow-[0_4px_12px_-2px_rgba(126,34,206,0.18)] group-hover:scale-105 transition-transform">
                <Users size={20} className="sm:w-6 sm:h-6 stroke-[2.2]" />
              </span>
              <div className="mt-4">
                <h2 className="font-arc-display text-[13px] sm:text-lg font-extrabold text-[#1E1B4B] leading-tight">
                  Explore
                </h2>
                <p className="font-sans text-[10px] sm:text-xs font-medium text-[#6B21A8]/80 mt-0.5 leading-tight">
                  Campus creators
                </p>
              </div>
            </Link>

            {/* Card 2: Brands & PR */}
            <Link
              href="/creators/brands"
              className="group bg-[#E0F2FE] hover:bg-[#D1ECFE] rounded-[22px] sm:rounded-[28px] p-4 sm:p-6 transition-all duration-200 flex flex-col items-start justify-between min-h-[128px] sm:min-h-[185px] shadow-[0_6px_20px_-8px_rgba(2,132,199,0.25)] hover:-translate-y-0.5 cursor-pointer"
            >
              <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white flex items-center justify-center text-[#0284C7] shadow-[0_4px_12px_-2px_rgba(2,132,199,0.18)] group-hover:scale-105 transition-transform">
                <Megaphone size={20} className="sm:w-6 sm:h-6 stroke-[2.2]" />
              </span>
              <div className="mt-4">
                <h2 className="font-arc-display text-[13px] sm:text-lg font-extrabold text-[#0C4A6E] leading-tight">
                  Brands &amp; PR
                </h2>
                <p className="font-sans text-[10px] sm:text-xs font-medium text-[#0369A1]/80 mt-0.5 leading-tight">
                  Collabs &amp; promos
                </p>
              </div>
            </Link>

            {/* Card 3: List Yourself */}
            <Link
              href="/profile?type=club"
              className="group bg-[#FEF3C7] hover:bg-[#FDEBAE] rounded-[22px] sm:rounded-[28px] p-4 sm:p-6 transition-all duration-200 flex flex-col items-start justify-between min-h-[128px] sm:min-h-[185px] shadow-[0_6px_20px_-8px_rgba(217,119,6,0.25)] hover:-translate-y-0.5 cursor-pointer"
            >
              <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white flex items-center justify-center text-[#D97706] shadow-[0_4px_12px_-2px_rgba(217,119,6,0.18)] group-hover:scale-105 transition-transform">
                <Plus size={20} className="sm:w-6 sm:h-6 stroke-[2.5]" />
              </span>
              <div className="mt-4">
                <h2 className="font-arc-display text-[13px] sm:text-lg font-extrabold text-[#451A03] leading-tight">
                  List Yourself
                </h2>
                <p className="font-sans text-[10px] sm:text-xs font-medium text-[#B45309]/80 mt-0.5 leading-tight">
                  Join free
                </p>
              </div>
            </Link>
          </div>

          <div className="mt-6 flex justify-center">
            <a
              href="mailto:theafterclasscommunity@gmail.com"
              className="inline-flex items-center gap-1.5 bg-white hover:bg-[#FEF3C7] text-[#881337] border border-[#881337]/25 px-4 py-1.5 rounded-full font-sans text-xs font-semibold shadow-xs transition-colors"
            >
              <Mail size={14} className="stroke-[2.4] text-[#E11D48]" />
              <span>theafterclasscommunity@gmail.com</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. MAIN DIRECTORY */}
      <div id="creators-grid" className="bg-[#FFFDF5] flex-1 pt-4 sm:pt-8 pb-28 md:pb-16 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Centered Category Icon Chips */}
          <div className="flex items-center justify-center pb-6 sm:pb-8 mb-8 border-b border-[#881337]/10">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`group inline-flex items-center gap-2 px-4 py-2 rounded-2xl font-arc-display text-xs sm:text-sm font-bold tracking-tight border-2 border-[#881337] transition-all duration-150 cursor-pointer select-none ${
                      isActive
                        ? 'bg-[#E11D48] text-white shadow-[3px_3px_0px_#881337] -translate-y-0.5'
                        : 'bg-white text-[#881337] shadow-[2px_2px_0px_#881337] hover:bg-[#FEF08A] hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#881337]'
                    }`}
                  >
                    <Icon
                      size={14}
                      className={`stroke-[2.5] transition-transform group-hover:scale-110 ${
                        isActive ? 'text-[#FEF08A]' : 'text-[#E11D48]'
                      }`}
                    />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Creator-Only Horizontally Slidable Compact Square Row */}
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pt-2 pb-5 px-2 no-scrollbar">
            <CreatorCard
              creator={{
                id: 'jethalal-das',
                instagram: 'jethalal.das',
                image: '/images/jethalal.jpg',
                description: 'Gada Electronics owner & part-time campus legend. Chai, jalebi-fafda, and daily chaos.',
                niches: ['Food', 'Vlogging', 'Comedy'],
                followers: 2500,
                verified: true,
              }}
            />

            {/* List Yourself as a Creator Card */}
            <Link
              href="/profile?type=club"
              className="group w-[225px] sm:w-[240px] aspect-square shrink-0 snap-start rounded-[24px] border-2 border-dashed border-[#881337]/40 hover:border-[#E11D48] bg-white/70 hover:bg-[#FFF1F2]/60 flex flex-col items-center justify-center p-5 text-center transition-all duration-200 hover:shadow-[4px_4px_0px_#881337] hover:-translate-y-1 cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-[#FEF08A] border-2 border-[#881337] shadow-[2px_2px_0px_#881337] flex items-center justify-center text-[#881337] group-hover:scale-110 transition-transform mb-3">
                <Plus size={22} className="stroke-[2.5]" />
              </div>
              <h3 className="font-arc-display text-base font-black text-[#881337] leading-tight mb-1">
                List yourself as a creator
              </h3>
              <p className="font-sans text-[11px] font-medium text-[#475569] max-w-[175px] leading-snug">
                Add your photo, handle, bio &amp; followers.
              </p>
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
