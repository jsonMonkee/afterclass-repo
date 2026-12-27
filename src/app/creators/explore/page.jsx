'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Plus,
  Sparkles,
  Code2,
  Music,
  Rocket,
  Clapperboard,
  Camera,
  HeartHandshake,
} from 'lucide-react';
import CreatorCard from '../../../components/CreatorCard';
import { supabase, isSupabaseConfigured } from '../../../lib/supabase';

const FALLBACK_CREATORS = [
  {
    id: 'jethalal-das',
    instagram: 'jethalal.das',
    image: '/images/jethalal.jpg',
    description: 'Gada Electronics owner & part-time campus legend. Chai, jalebi-fafda, and daily chaos.',
    niches: ['Food', 'Vlogging', 'Comedy'],
    followers: 2500,
    verified: true,
  },
];

const CATEGORIES = [
  { id: 'All', label: 'All', icon: Sparkles },
  { id: 'tech', label: 'Tech', icon: Code2 },
  { id: 'music', label: 'Music', icon: Music },
  { id: 'startup', label: 'Startups', icon: Rocket },
  { id: 'dance', label: 'Dance', icon: Clapperboard },
  { id: 'photo', label: 'Photo & Film', icon: Camera },
  { id: 'food', label: 'Food', icon: HeartHandshake },
];

export default function ExploreCreatorsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [creators, setCreators] = useState(FALLBACK_CREATORS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    if (!isSupabaseConfigured || !supabase) return;

    const loadCreators = async () => {
      try {
        const [{ data: creatorRows }, { data: submissionRows }] = await Promise.all([
          supabase
            .from('creators')
            .select('id, instagram_handle, avatar_url, bio, niches, followers, verified')
            .eq('status', 'approved')
            .order('followers', { ascending: false }),
          supabase
            .from('profile_submissions')
            .select('*')
            .eq('profile_type', 'club')
            .eq('status', 'approved')
            .order('created_at', { ascending: false }),
        ]);

        if (!active) return;

        const fromCreators = Array.isArray(creatorRows)
          ? creatorRows.map((c) => ({
              id: c.id,
              instagram: c.instagram_handle,
              image: c.avatar_url || '',
              description: c.bio || '',
              niches: Array.isArray(c.niches) ? c.niches : [],
              followers: c.followers ?? 0,
              verified: Boolean(c.verified),
            }))
          : [];

        const fromSubmissions = Array.isArray(submissionRows)
          ? submissionRows.map((s) => ({
              id: s.id,
              instagram: s.instagram || s.organization || s.name || '',
              image: s.logo_url || s.cover_image_url || '',
              description: s.description || s.tagline || '',
              niches: s.category ? s.category.split(',').map((n) => n.trim()).filter(Boolean).slice(0, 3) : [],
              followers: s.members_count ?? s.role ?? 0,
              verified: true,
            }))
          : [];

        const combined = [...fromCreators, ...fromSubmissions];
        if (combined.length > 0) setCreators(combined);
      } catch {
      } finally {
        if (active) setLoading(false);
      }
    };

    loadCreators();
    return () => {
      active = false;
    };
  }, []);

  const filteredCreators = creators.filter((c) => {
    if (selectedCategory === 'All') return true;
    const haystack = `${(c.niches || []).join(' ')} ${c.description || ''}`.toLowerCase();
    return haystack.includes(selectedCategory.toLowerCase());
  });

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
      <div className="max-w-5xl mx-auto px-4 sm:px-8 pt-6 pb-28">
        {/* Back Button Header (no navbar) */}
        <div className="flex items-center justify-between gap-4 mb-6 sm:mb-8">
          <Link
            href="/creators"
            className="inline-flex items-center gap-2 bg-white hover:bg-[#FEF08A] text-[#881337] font-arc-display text-xs sm:text-sm font-bold px-4 py-2 rounded-2xl border-2 border-[#881337] shadow-[3px_3px_0px_#881337] hover:-translate-y-0.5 transition-all"
          >
            <ArrowLeft size={16} className="stroke-[2.5]" />
            <span>Back</span>
          </Link>
          <span className="font-arc-mono text-[10px] font-black uppercase tracking-widest text-[#E11D48] bg-[#FFF1F2] border border-[#E11D48]/30 px-3 py-1 rounded-full">
            Explore Creators
          </span>
        </div>

        <div className="text-center mb-6 sm:mb-8">
          <h1 className="font-arc-display text-3xl sm:text-4xl font-black text-[#0F172A] tracking-tight">
            Campus{' '}
            <span
              className="text-[#E11D48] font-bold text-[1.2em] leading-none"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              Creators
            </span>
          </h1>
          <p className="font-sans text-xs sm:text-sm text-[#475569] mt-1">
            Swipe through Amity Kolkata creators or list your own page.
          </p>
        </div>

        {/* Centered Category Icon Chips */}
        <div className="flex items-center justify-center pb-6 mb-7 border-b border-[#881337]/10">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {CATEGORIES.map((cat) => {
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

        {/* Horizontally Slidable Compact Square Creator Cards */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pt-2 pb-5 px-2 no-scrollbar">
          {filteredCreators.map((creator) => (
            <CreatorCard key={creator.id} creator={creator} />
          ))}

          {filteredCreators.length === 0 && (
            <div className="w-[225px] sm:w-[240px] aspect-square shrink-0 snap-start rounded-[24px] border-2 border-dashed border-black/15 bg-white/60 flex flex-col items-center justify-center p-5 text-center">
              <p className="font-sans text-xs font-semibold text-[#64748B]">
                No creators in this niche yet.
              </p>
            </div>
          )}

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
  );
}
