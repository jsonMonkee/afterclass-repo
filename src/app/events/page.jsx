'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { campusEvents as fallbackEvents } from '../../data/amityData';
import { afterclassApi } from '../../lib/api';
import { useApp } from '../../context/AppContext';
import Footer from '../../components/Footer';
import SocialEventCard from '../../components/SocialEventCard';

export default function EventsPage() {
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

  return (
    <div className="bg-[#FFFDF5] min-h-screen text-[#000000] flex flex-col font-sans select-none selection:bg-[#E11D48] selection:text-[#FFFDF5]">
      <div className="flex-1 py-6 sm:py-16 px-5 sm:px-12">
        <div className="max-w-6xl mx-auto">

          {/* Section Header & Filter Pills */}
          <div className="flex flex-col items-start text-left md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-5 sm:pb-8 mb-7 sm:mb-12 border-b border-black/10">
            <div className="max-w-md">
              <span className="font-sans text-[10.5px] font-bold text-[#E11D48] uppercase tracking-[0.16em] block mb-1">
                Live &amp; Upcoming ✨
              </span>
              <h1 className="font-arc-display text-3xl sm:text-4xl text-[#000000] font-black tracking-tight mb-1.5">
                Events
              </h1>
              <p className="font-sans text-xs sm:text-sm text-[#475569] leading-snug">
                Student-led fests, gigs &amp; meetups 🎉 on and off campus.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-start md:justify-end gap-2 w-full md:w-auto">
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

          {/* Events Grid */}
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

      <div className="hidden md:block">
        <Footer />
      </div>
    </div>
  );
}
