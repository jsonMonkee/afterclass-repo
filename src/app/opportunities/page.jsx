'use client';

import React from 'react';
import Link from 'next/link';
import { Briefcase, FolderGit2, Users, Search, ArrowUpRight } from 'lucide-react';
import Footer from '../../components/Footer';

const WORK_PILLARS = [
  {
    id: 'projects',
    title: 'Projects',
    desc: 'Hands-on student builds, freelance gigs, and open collaborations.',
    icon: FolderGit2,
    accent: 'bg-[#FEF08A]',
  },
  {
    id: 'referrals',
    title: 'Referral-Based Jobs',
    desc: 'Warm introductions from Amity seniors and alumni at real teams.',
    icon: Users,
    accent: 'bg-[#FFE4E6]',
  },
  {
    id: 'direct',
    title: 'Direct Job Portal',
    desc: 'Updated, clutter-free list of verified internships and roles.',
    icon: Search,
    accent: 'bg-[#E0F2FE]',
  },
];

export default function OpportunitiesPage() {
  return (
    <div className="bg-[#E11D48] min-h-screen text-[#000000] flex flex-col font-sans select-none selection:bg-[#FFFDF5] selection:text-[#E11D48]">
      {/* 1. HERO SECTION */}
      <section className="arc-grain-red text-white pb-9 sm:pb-16 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <img
            src="/images/opportunities-hero-bg.jpg"
            alt=""
            className="w-full h-full object-cover object-bottom opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#E11D48] via-[#E11D48]/40 to-[#E11D48]/80" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto pt-4 sm:pt-8 pb-5 sm:pb-12 text-center flex flex-col items-center px-4">
          <div className="inline-flex items-center gap-1.5 bg-[#881337] px-3 py-1 sm:px-4 sm:py-1.5 rounded-full font-sans text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#FFFDF5] mb-2.5 sm:mb-4 border border-white/15">
            <Briefcase size={12} />
            <span>WORK &amp; OPPORTUNITIES</span>
          </div>

          <h1 className="font-arc-display text-white text-2xl sm:text-6xl md:text-[64px] leading-[1.08] max-w-3xl mb-2.5 sm:mb-5">
            “Make your market on demand skills off campus with us.”
          </h1>

          <p className="text-white/90 text-[12.5px] sm:text-lg max-w-xl mx-auto font-normal leading-snug sm:leading-relaxed">
            Projects, referral-based jobs, and a direct job search portal — updated cleanly with zero clutter.
          </p>
        </div>

        <div className="scallop-bottom-cream"></div>
      </section>

      {/* 2. WORK PILLARS + COMING SOON CARD */}
      <div className="bg-[#FFFDF5] flex-1 py-12 sm:py-16 pb-28 md:pb-20 px-5 sm:px-10">
        <div className="max-w-5xl mx-auto space-y-10">
          {/* 3 Clean Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {WORK_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.id}
                  className="text-left rounded-2xl border-2 border-[#000000] p-5 bg-white shadow-[4px_4px_0px_0px_#000000]"
                >
                  <div className={`w-10 h-10 rounded-xl ${pillar.accent} border-2 border-[#000000] flex items-center justify-center mb-3`}>
                    <Icon size={18} className="text-[#000000]" />
                  </div>
                  <h2 className="font-arc-display text-lg font-black text-[#000000] mb-1">
                    {pillar.title}
                  </h2>
                  <p className="font-sans text-xs text-[#475569] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Previous Coming Soon Card */}
          <div className="max-w-2xl mx-auto text-center py-12 px-8 bg-white rounded-3xl border-[3px] border-[#000000] shadow-[8px_8px_0px_0px_#000000]">
            <div className="inline-block bg-[#FEF08A] border-2 border-[#000000] px-4 py-1.5 rounded-xl font-arc-mono text-xs font-black uppercase tracking-wider text-[#000000] mb-6 shadow-[2px_2px_0px_0px_#000000]">
              ⚡ CAREER &amp; AUDITIONS CALLOUTS
            </div>

            <h2 className="font-bungee text-4xl sm:text-6xl text-[#E11D48] tracking-wider uppercase mb-6 leading-none">
              COMING SOON
            </h2>

            <p className="font-arc-display font-extrabold text-lg sm:text-xl text-[#000000] mb-4">
              Amity Placement Cell ki cheezein sirf limited logon ke liye hoti hain, sabke liye nahi 👀 jaise wo advertise karte hain.<br className="hidden sm:block" />
              Your bhaiyas are here to curate the real hackathons and open opportunities for everyone.
            </p>

            <p className="font-arc-mono text-xs text-[#71717A] max-w-md mx-auto leading-relaxed">
              Stay tuned kyunki Afterclass nahi kiya to kya kiya.
            </p>

            <div className="mt-8 flex justify-center">
              <Link
                href="/notices"
                className="inline-flex items-center gap-2 font-arc-mono text-xs font-black uppercase tracking-wider bg-[#000000] text-white px-6 py-3.5 rounded-xl border-2 border-[#000000] hover:bg-[#E11D48] transition-colors shadow-[4px_4px_0px_0px_#E11D48]"
              >
                <span>View Official Notices</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden md:block">
        <Footer />
      </div>
    </div>
  );
}
