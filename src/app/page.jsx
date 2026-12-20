'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Flame, Plus } from 'lucide-react';
import { campusEvents as fallbackEvents } from '../data/amityData';
import { afterclassApi } from '../lib/api';
import { useApp } from '../context/AppContext';
import Footer from '../components/Footer';
import BounceCards from '../components/BounceCards';
import SocialEventCard from '../components/SocialEventCard';

export default function HomePage() {
  const { savedItems, toggleSave, searchQuery } = useApp();
  const [eventsList, setEventsList] = useState(fallbackEvents);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    let active = true;
    afterclassApi.getEvents()
      .then((res) => {
        if (!active || !res?.data?.length) return;
        const mapped = res.data.map((ev) => ({
          id: ev.id,
          title: ev.title,
          category: ev.badge || 'Cultural & Music',
          club: ev.organizer || 'Afterclass',
          clubId: ev.clubId || '',
          date: ev.date,
          time: ev.time,
          venue: ev.location,
          status: 'Registration open',
          badge: ev.badge || 'CAMPUS EVENT',
          description: ev.description || '',
          image: ev.image || '',
          organizer: ev.organizer || '',
          verified: true,
        }));
        setEventsList(mapped);
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  const categories = ['All', ...Array.from(new Set(eventsList.map(ev => ev.category).filter(Boolean)))];

  const filteredEvents = eventsList.filter(ev => {
    const matchesCat = selectedCategory === 'All' || ev.category.toLowerCase().includes(selectedCategory.toLowerCase());
    const matchesQuery = !searchQuery || 
                         ev.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         ev.club.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         ev.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  const eventPhotos = [
    'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600&h=600&fit=crop&q=80',
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=600&fit=crop&q=80',
    'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600&h=600&fit=crop&q=80',
    'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=600&fit=crop&q=80',
    'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&h=600&fit=crop&q=80'
  ];

  const testimonialsList = [
    {
      quote: "Afterclass clubs aur events ke liye hai jo campus mein aur bahar students organize kar rahe hain.",
      handle: "@narendramodi"
    },
    {
      quote: "Ab se koi bhi event miss out nahi hoga 🎉 Ek hi jagah pe har cheez milegi jo humare college mein ho rahi hai.",
      handle: "@rahulgandhi"
    },
    {
      quote: "College ke startups ho ya business 🚀 Tum sabko grow karne ki ek jagah milega, aur ek dusre ko support karne ka mauka bhi!",
      handle: "@mamtabanerjee"
    },
    {
      quote: "Ab se jobs ho ya internships ya referrals 💼 Hum log help karenge best walon ko sort out karne mein!",
      handle: "@donaldtrump"
    }
  ];

  return (
    <div className="bg-[#E11D48] min-h-screen text-[#000000] flex flex-col font-sans select-none selection:bg-[#FFFDF5] selection:text-[#E11D48]">
      
      {/* 1. HERO SECTION */}
      <section className="arc-grain-red text-white pb-9 sm:pb-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto pt-4 sm:pt-8 pb-4 sm:pb-12 px-4 sm:px-6 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-1.5 bg-[#881337] px-3 py-1 sm:px-3.5 sm:py-1 rounded-full font-sans text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#FFFDF5] mb-2.5 sm:mb-4 border border-white/15">
            <Flame size={12} />
            <span>CAMPUS FESTS &amp; SESSIONS</span>
          </div>

          <h1 className="font-arc-display text-white text-2xl sm:text-5xl md:text-[62px] leading-[1.08] max-w-4xl mb-2.5 sm:mb-6">
            &ldquo;No more missed fests <span className="whitespace-nowrap">or 100 group notifications.&rdquo;</span>
          </h1>

          <p className="text-white/90 text-[12.5px] sm:text-lg max-w-xl mx-auto font-normal leading-snug sm:leading-relaxed mb-4 sm:mb-8">
            Every competition, concert, tech sprint, aur open mic across Amity University Kolkata. RSVP passes directly through your student profile.
          </p>

          {/* Interactive BounceCards Fan for Events */}
          <div className="w-full flex items-center justify-center py-2 overflow-visible">
            <BounceCards
              images={eventPhotos}
              containerWidth={540}
              containerHeight={300}
              cardSize={200}
              spread={95}
              rotation={10}
              arc={-12}
              pushDistance={140}
              hoverScale={1.08}
              bounciness={0.65}
              borderColor="#FFFDF5"
              radius={24}
              shadow
              enableHover
            />
          </div>
        </div>

        <div className="scallop-bottom-cream"></div>
      </section>

      {/* 2. CAMPUS LOVE / TESTIMONIALS SECTION — Seamless white background, no cards, clean typography */}
      <section className="bg-[#FFFDF5] text-[#000000] pt-16 pb-12 px-6 sm:px-12 border-b border-black/10">
        <div className="max-w-[85rem] mx-auto text-center">
          
          <div className="flex items-center justify-center gap-6 mb-12">
            <svg className="w-6 h-6 text-[#E11D48]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
            </svg>
            <svg className="w-6 h-6 text-[#E11D48]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <svg className="w-6 h-6 text-[#E11D48]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 18l8-14 8 14"/>
              <path d="M6.5 13.5h11"/>
              <circle cx="18" cy="8" r="2"/>
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 text-center items-start">
            {testimonialsList.map((item, idx) => (
              <div 
                key={idx} 
                className="flex flex-col items-center justify-between min-h-[160px] group px-3"
              >
                <p className="font-arc-display text-lg sm:text-[21px] text-[#E11D48] leading-snug tracking-tight font-extrabold max-w-xs mb-6 group-hover:text-[#BE123C] transition-colors">
                  {item.quote}
                </p>

                <div className="inline-block bg-[#FFF1F2] border border-[#FECDD3] rounded-full px-4 py-1.5 transition-transform group-hover:scale-105 shadow-xs">
                  <span className="font-arc-mono text-[10.5px] font-bold text-[#E11D48] tracking-wider uppercase">
                    {item.handle}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. EVENTS DIRECTORY ON WARM CREAM */}
      <div className="bg-[#FFFDF5] flex-1 py-16 px-6 sm:px-12">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header & Filter Pills */}
          <div className="flex flex-col items-center text-center md:flex-row md:items-end md:text-left justify-between gap-6 pb-8 mb-12 border-b border-black/10">
            <div>
              <span className="font-arc-mono text-xs font-bold text-[#E11D48] uppercase tracking-wider block mb-2">
                CAMPUS ARCHIVE · 2026
              </span>
              <h2 className="font-arc-display text-3xl sm:text-4xl text-[#000000] font-black tracking-tight">
                Upcoming campus calendar.
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full font-arc-mono text-xs font-bold transition-all cursor-pointer ${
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

          {/* Events Grid: Social Cards matching reference */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.slice(0, 1).map(event => (
              <SocialEventCard 
                key={event.id}
                event={event}
                isSaved={savedItems.has(event.id)}
                onToggleSave={toggleSave}
              />
            ))}

            {/* List Your Own Event Card */}
            <Link
              href="/profile?type=event"
              className="group min-h-[340px] rounded-[28px] border-2 border-dashed border-[#881337]/40 hover:border-[#E11D48] bg-white/70 hover:bg-[#FFF1F2]/60 flex flex-col items-center justify-center p-8 text-center transition-all duration-200 hover:shadow-[6px_6px_0px_#881337] hover:-translate-y-1 cursor-pointer"
            >
              <div className="w-16 h-16 rounded-full bg-[#FEF08A] border-2 border-[#881337] shadow-[3px_3px_0px_#881337] flex items-center justify-center text-[#881337] group-hover:scale-110 transition-transform mb-4">
                <Plus size={28} className="stroke-[2.5]" />
              </div>
              <h3 className="font-arc-display text-xl font-black text-[#881337] mb-1.5">
                List your own event
              </h3>
              <p className="font-sans text-xs font-medium text-[#475569] max-w-[220px]">
                Organizing something on or off campus? Add it from your profile.
              </p>
            </Link>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
}
