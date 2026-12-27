'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus, X } from 'lucide-react';
import { afterclassApi } from '../../lib/api';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { useApp } from '../../context/AppContext';
import Footer from '../../components/Footer';
import SocialEventCard from '../../components/SocialEventCard';

const FEATURED_EVENT = {
  id: 'beyond-the-clouds',
  title: 'Beyond The Clouds',
  category: 'OPEN AIR ROOFTOP',
  club: 'Afterclass',
  badge: 'OPEN AIR ROOFTOP',
  date: 'SAT · 26 DEC',
  time: '3:00 PM onwards',
  venue: 'Glook The Sky Lounge, Kolkata',
  description: '11 hours of magic above the skyline with Aalika, Aayna, Arcane, Melonfluxx, Nash & more.',
  image: '/images/beyond-the-clouds.jpg',
  verified: true,
};

export default function EventsPage() {
  const { savedItems, toggleSave, searchQuery } = useApp();
  const [eventsList, setEventsList] = useState([FEATURED_EVENT]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [eventTab, setEventTab] = useState('upcoming');
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [previewImage, setPreviewImage] = useState(null);

  const spotlightEvents = eventsList.slice(0, 5);
  const activeSpotlight = spotlightEvents[spotlightIndex % Math.max(spotlightEvents.length, 1)] || null;
  const prevSpotlight = spotlightEvents.length > 1
    ? spotlightEvents[(spotlightIndex - 1 + spotlightEvents.length) % spotlightEvents.length]
    : null;
  const nextSpotlight = spotlightEvents.length > 1
    ? spotlightEvents[(spotlightIndex + 1) % spotlightEvents.length]
    : null;

  useEffect(() => {
    if (spotlightEvents.length <= 1) return;
    const timer = setInterval(() => {
      setSpotlightIndex((i) => (i + 1) % spotlightEvents.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [spotlightEvents.length]);

  useEffect(() => {
    let active = true;
    const loadEvents = async () => {
      try {
        if (isSupabaseConfigured && supabase) {
          const { data } = await supabase
            .from('profile_submissions')
            .select('*')
            .eq('profile_type', 'event')
            .eq('status', 'approved')
            .order('created_at', { ascending: false });
          if (active && Array.isArray(data) && data.length > 0) {
            const mapped = data.map((ev) => ({
              id: ev.id,
              title: ev.organization || ev.name || 'Campus Event',
              category: ev.event_badge || ev.category || 'CAMPUS EVENT',
              club: ev.role || ev.name || 'Afterclass',
              date: ev.event_date || 'TBA',
              time: ev.event_time || '',
              venue: ev.event_venue || 'Amity Kolkata',
              status: 'Registration open',
              badge: ev.event_badge || 'CAMPUS EVENT',
              description: ev.description || '',
              image: ev.cover_image_url || ev.logo_url || '',
              organizer: ev.role || ev.name || 'Afterclass',
              verified: true,
            }));
            setEventsList([FEATURED_EVENT, ...mapped]);
            return;
          }
        }
      } catch {}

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
    };

    loadEvents();
    return () => { active = false; };
  }, []);

  const allEvents = [FEATURED_EVENT, ...eventsList.filter((ev) => ev.id !== 'beyond-the-clouds')];
  const categories = ['All', ...Array.from(new Set(allEvents.map(ev => ev.category).filter(Boolean)))];

  const filteredEvents = allEvents.filter(ev => {
    const matchesCat = selectedCategory === 'All' || (ev.category || ev.badge || '').toLowerCase().includes(selectedCategory.toLowerCase());
    const matchesQuery = !searchQuery ||
                         ev.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (ev.club || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (ev.description || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="bg-[#FFFDF5] min-h-screen text-[#000000] flex flex-col font-sans select-none selection:bg-[#E11D48] selection:text-[#FFFDF5]">
      {/* IN THE SPOTLIGHT HERO */}
      {activeSpotlight && (
        <section className="relative w-full bg-[#E11D48] text-white pt-4 pb-6 sm:pt-6 sm:pb-8 overflow-x-clip">
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <div className="text-center mb-3 sm:mb-4">
              <span className="inline-block font-arc-mono text-[10px] font-black uppercase tracking-[0.18em] bg-[#FEF08A] text-[#881337] px-3 py-1 rounded-full border-2 border-[#881337] shadow-[2px_2px_0px_#881337] mb-2">
                In the spotlight
              </span>
              <h2
                style={{ fontFamily: "'Caveat', cursive" }}
                className="text-4xl sm:text-5xl font-bold tracking-normal text-white leading-none"
              >
                Events Around You
              </h2>
              <p className="font-sans text-xs sm:text-sm font-medium text-rose-100 mt-1">
                List your events or PRs.
              </p>
            </div>

            <div className="relative h-[310px] sm:h-[345px] flex items-center justify-center">
              {spotlightEvents.map((ev, idx) => {
                const total = spotlightEvents.length;
                let offset = idx - (spotlightIndex % total);
                if (offset > total / 2) offset -= total;
                if (offset < -total / 2) offset += total;

                const isCenter = offset === 0;
                const isLeft = offset === -1;
                const isRight = offset === 1;
                const isVisible = isCenter || isLeft || isRight;

                let transform = 'translateX(0) scale(0.65)';
                let opacity = 0;
                let zIndex = 0;
                let filter = 'brightness(0.55)';

                if (isCenter) {
                  transform = 'translateX(0) scale(1) rotate(0deg)';
                  opacity = 1;
                  zIndex = 30;
                  filter = 'brightness(1)';
                } else if (isLeft) {
                  transform = 'translateX(-66%) scale(0.78) rotate(-7deg)';
                  opacity = 0.72;
                  zIndex = 20;
                  filter = 'brightness(0.75)';
                } else if (isRight) {
                  transform = 'translateX(66%) scale(0.78) rotate(7deg)';
                  opacity = 0.72;
                  zIndex = 20;
                  filter = 'brightness(0.75)';
                }

                return (
                  <div
                    key={ev.id || idx}
                    onClick={() => !isCenter && setSpotlightIndex(idx)}
                    style={{
                      transform,
                      opacity,
                      zIndex,
                      filter,
                      transition: 'transform 550ms cubic-bezier(0.22, 1, 0.36, 1), opacity 450ms ease, filter 450ms ease',
                      pointerEvents: isVisible ? 'auto' : 'none',
                    }}
                    className={`absolute w-[250px] sm:w-[275px] ${isCenter ? '' : 'cursor-pointer'}`}
                  >
                    <SocialEventCard
                      event={{ ...ev, club: ev.club || ev.badge || 'Afterclass' }}
                      isSaved={savedItems.has(ev.id)}
                      onToggleSave={toggleSave}
                    />
                  </div>
                );
              })}
            </div>

            {/* Pagination Dots */}
            {spotlightEvents.length > 1 && (
              <div className="flex items-center justify-center gap-1.5 mt-3">
                {spotlightEvents.map((ev, idx) => (
                  <button
                    key={ev.id || idx}
                    type="button"
                    onClick={() => setSpotlightIndex(idx)}
                    aria-label={`Go to spotlight ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer border border-[#881337] ${
                      idx === spotlightIndex % spotlightEvents.length
                        ? 'w-8 bg-[#FEF08A]'
                        : 'w-2 bg-white/50 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Scalloped Edge Transition */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 -bottom-[13px] h-[14px] pointer-events-none z-30"
            style={{
              backgroundImage: 'radial-gradient(circle at 10px 0px, #E11D48 10px, transparent 10.5px)',
              backgroundSize: '20px 14px',
              backgroundRepeat: 'repeat-x',
            }}
          />
        </section>
      )}

      <div className="flex-1 pt-8 pb-28 sm:py-16 px-5 sm:px-12">
        <div className="max-w-6xl mx-auto">

          {/* Section Header with Upcoming / Past Pills */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 sm:pb-8 mb-6 sm:mb-10 border-b border-black/10 pl-1">
            <div>
              <h1 className="font-arc-display text-3xl sm:text-4xl text-[#000000] font-black tracking-tight mb-1">
                Events
              </h1>
              <p className="font-sans text-xs sm:text-sm text-[#475569] leading-snug">
                Student-led fests, gigs &amp; meetups on and off campus.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 bg-white border-2 border-[#881337] rounded-full p-1 shadow-[3px_3px_0px_#881337] w-fit">
              <button
                type="button"
                onClick={() => setEventTab('upcoming')}
                className={`px-4 py-1.5 rounded-full font-arc-display text-xs font-bold transition-all cursor-pointer ${
                  eventTab === 'upcoming'
                    ? 'bg-[#E11D48] text-white shadow-xs'
                    : 'text-[#881337] hover:bg-[#FFF1F2]'
                }`}
              >
                Upcoming
              </button>
              <button
                type="button"
                onClick={() => setEventTab('past')}
                className={`px-4 py-1.5 rounded-full font-arc-display text-xs font-bold transition-all cursor-pointer ${
                  eventTab === 'past'
                    ? 'bg-[#E11D48] text-white shadow-xs'
                    : 'text-[#881337] hover:bg-[#FFF1F2]'
                }`}
              >
                Past Events
              </button>
            </div>
          </div>

          {eventTab === 'upcoming' ? (
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 pl-1 pr-5 sm:px-0">
              {filteredEvents.map(event => (
                <div
                  key={event.id}
                  onClick={() => event.image && setPreviewImage({ src: event.image, alt: event.title })}
                  className="w-[215px] sm:w-[245px] shrink-0 snap-start cursor-pointer"
                >
                  <SocialEventCard
                    event={event}
                    isSaved={savedItems.has(event.id)}
                    onToggleSave={toggleSave}
                  />
                </div>
              ))}

              {/* List Your Own Event Card */}
              <Link
                href="/profile?type=event"
                className="group w-[215px] sm:w-[245px] shrink-0 snap-start aspect-[4/5] rounded-[24px] border-2 border-dashed border-[#881337]/40 hover:border-[#E11D48] bg-white/70 hover:bg-[#FFF1F2]/60 flex flex-col items-center justify-center p-5 text-center transition-all duration-200 hover:shadow-[4px_4px_0px_#881337] hover:-translate-y-1 cursor-pointer"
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
          ) : (
            <div className="rounded-2xl border-2 border-dashed border-black/15 bg-white/60 px-6 py-10 text-center">
              <p className="font-sans text-xs sm:text-sm font-medium text-[#64748B]">
                No past events yet. Completed campus events will appear here.
              </p>
            </div>
          )}

        </div>
      </div>

      <div className="hidden md:block">
        <Footer />
      </div>

      {/* Full-Size Event Poster Lightbox */}
      {previewImage && (
        <div
          onClick={() => setPreviewImage(null)}
          className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setPreviewImage(null)}
            aria-label="Close image preview"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-[#0F172A] flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer"
          >
            <X size={20} className="stroke-[2.5]" />
          </button>
          <img
            src={previewImage.src}
            alt={previewImage.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
