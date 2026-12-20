'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Users, Plus } from 'lucide-react';
import { campusClubs as fallbackClubs } from '../../data/amityData';
import { afterclassApi } from '../../lib/api';
import { useApp } from '../../context/AppContext';
import Footer from '../../components/Footer';
import ClubHeroDeck from '../../components/ClubHeroDeck';
import PhoneClubCard from '../../components/PhoneClubCard';

export default function ClubsPage() {
  const { followedClubs, toggleFollow, searchQuery } = useApp();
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
    'All', 
    'Coding and technology', 
    'Music', 
    'Entrepreneurship', 
    'Dance and performing arts', 
    'Photography and media', 
    'Social impact and volunteering'
  ];

  const filteredClubs = clubsList.filter(club => {
    const matchesCat = selectedCategory === 'All' || club.category === selectedCategory;
    const matchesQuery = !searchQuery || 
                         club.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         club.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         club.openRoles.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="bg-[#E11D48] min-h-screen text-[#000000] flex flex-col font-sans select-none selection:bg-[#FFFDF5] selection:text-[#E11D48]">
      
      {/* 1. HERO SECTION */}
      <section className="arc-grain-red text-white pt-2 sm:pt-4 pb-12 sm:pb-20 relative overflow-hidden">
        {/* Blended Clubs Hero Background Image */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <img
            src="/images/clubs-hero-bg.jpg"
            alt=""
            className="w-full h-full object-cover object-bottom opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#E11D48] via-[#E11D48]/40 to-[#E11D48]/80" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto pt-1 sm:pt-5 pb-1 sm:pb-2 px-4 sm:px-6 text-center flex flex-col items-center">
          {/* Playful Tilted Sticker Eyebrow */}
          <div className="inline-flex items-center gap-1.5 bg-[#FEF08A] text-[#881337] px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full border-2 border-[#881337] shadow-[2px_2px_0px_#881337] -rotate-2 hover:rotate-0 transition-transform mb-2 sm:mb-4">
            <Users size={11} className="stroke-[2.5]" />
            <span className="font-sans text-[9.5px] sm:text-[11px] font-black uppercase tracking-[0.14em]">
              Campus Clubs
            </span>
          </div>

          {/* Punchy Unquoted Headline with Yellow Accent */}
          <h1 className="font-arc-display text-white text-[23px] sm:text-5xl font-black leading-[1.06] tracking-tight mb-1.5 sm:mb-3">
            Find{' '}
            <span className="relative inline-block text-[#FEF08A]">
              your club
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 -bottom-0.5 sm:-bottom-1 h-1 sm:h-1.5 rounded-full bg-[#FEF08A]/45"
              />
            </span>{' '}
            beyond class.
          </h1>

          {/* Clean Concise Subline */}
          <p className="font-sans text-white/90 text-[12px] sm:text-[15px] max-w-md mx-auto font-medium leading-snug sm:leading-relaxed mb-5 sm:mb-3">
            Coding, music ya drama 🎭 apni pasand ki society dhoondo aur seedha join karo.
          </p>

          {/* Compact Micro Meta Row (desktop/tablet) */}
          <div className="hidden sm:flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs font-sans font-semibold text-white/80 mb-3">
            <span>Auditions</span>
            <span className="w-1 h-1 rounded-full bg-[#FEF08A]" />
            <span>Recruitment</span>
            <span className="w-1 h-1 rounded-full bg-[#FEF08A]" />
            <span>Direct Join</span>
          </div>

          {/* Interactive 3D Fanned Club Deck */}
          <div className="w-full flex items-center justify-center">
            <ClubHeroDeck clubs={clubsList} />
          </div>
        </div>

        <div className="scallop-bottom-cream"></div>
      </section>

      {/* 2. MAIN DIRECTORY */}
      <div className="bg-[#FFFDF5] flex-1 py-8 sm:py-16 pb-28 md:pb-16 px-4 sm:px-8 md:px-12">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-5 sm:pb-8 mb-7 sm:mb-12 border-b border-black/10">
            <div>
              <span className="font-sans text-[10.5px] sm:text-xs font-bold text-[#E11D48] uppercase tracking-[0.16em] block mb-1 sm:mb-2">
                VERIFIED COLLECTIVES
              </span>
              <h2 className="font-arc-display text-2xl sm:text-4xl text-[#000000] font-black tracking-tight">
                Student-led clubs directory.
              </h2>
            </div>

            <div className="flex flex-nowrap md:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-1 md:pb-0">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 whitespace-nowrap px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full font-sans text-xs font-bold transition-all cursor-pointer ${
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

          {/* Clubs Grid: 1 Club Card + List Your Own Club Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredClubs.slice(0, 1).map(club => {
              const isFollowed = followedClubs.has(club.id);

              return (
                <PhoneClubCard 
                  key={club.id}
                  club={club}
                  isFollowed={isFollowed}
                  onToggleFollow={toggleFollow}
                />
              );
            })}

            {/* List Your Own Club Card */}
            <Link
              href="/profile?type=club"
              className="group min-h-[320px] rounded-[28px] border-2 border-dashed border-[#881337]/40 hover:border-[#E11D48] bg-white/70 hover:bg-[#FFF1F2]/60 flex flex-col items-center justify-center p-8 text-center transition-all duration-200 hover:shadow-[6px_6px_0px_#881337] hover:-translate-y-1 cursor-pointer"
            >
              <div className="w-16 h-16 rounded-full bg-[#FEF08A] border-2 border-[#881337] shadow-[3px_3px_0px_#881337] flex items-center justify-center text-[#881337] group-hover:scale-110 transition-transform mb-4">
                <Plus size={28} className="stroke-[2.5]" />
              </div>
              <h3 className="font-arc-display text-xl font-black text-[#881337] mb-1.5">
                List your own club
              </h3>
              <p className="font-sans text-xs font-medium text-[#475569] max-w-[220px]">
                Running a society or collective? Add it from your profile.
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
