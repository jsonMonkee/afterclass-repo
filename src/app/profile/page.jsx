'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  User, 
  Crown, 
  Briefcase, 
  Lock, 
  X, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle,
  Building2,
  Phone,
  Mail,
  ArrowRight,
  ShieldCheck,
  UploadCloud
} from 'lucide-react';
import Footer from '../../components/Footer';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';

export default function ProfilePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [profileType, setProfileType] = useState('club'); // 'club' | 'dhanda'
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    organization: '',
    whatsapp: '',
    instagram: '',
    category: 'Cultural',
    description: '',
    secretCode: ''
  });
  const [statusMsg, setStatusMsg] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.organization) {
      setStatusMsg({ type: 'error', text: 'Saare required fields bharo pehle!' });
      return;
    }

    setSubmitting(true);
    setStatusMsg(null);

    // Save to Supabase if configured
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('profile_submissions').insert([
        {
          profile_type: profileType,
          name: formData.name.trim(),
          role: formData.role.trim(),
          organization: formData.organization.trim(),
          whatsapp: formData.whatsapp.trim() || null,
          instagram: formData.instagram.trim() || null,
          category: formData.category || null,
          description: formData.description.trim() || null,
          passcode_used: null,
          status: 'pending'
        }
      ]);

      if (error) {
        console.error('Supabase insert error:', error);
        setSubmitting(false);
        setStatusMsg({
          type: 'error',
          text: `Could not save to database: ${error.message}`
        });
        return;
      }
    }

    setSubmitting(false);
    setStatusMsg({ 
      type: 'success', 
      text: `Badhai ho ${formData.name}! ${profileType === 'club' ? 'Club Leader' : 'Dhanda Owner'} profile submission receive ho gaya hai. Team verify karke 2 ghante mein live karegi.` 
    });

    setTimeout(() => {
      setIsModalOpen(false);
      setStatusMsg(null);
      setFormData({
        name: '',
        role: '',
        organization: '',
        whatsapp: '',
        instagram: '',
        category: 'Cultural',
        description: '',
        secretCode: ''
      });
    }, 2800);
  };

  return (
    <div className="bg-[#E11D48] min-h-screen text-[#000000] flex flex-col font-sans select-none selection:bg-[#FFFDF5] selection:text-[#E11D48]">
      
      {/* 1. HERO SECTION */}
      <section className="arc-grain-red text-white pb-9 sm:pb-16 relative overflow-hidden">
        {/* Blended Profile Hero Background Image */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <img
            src="/images/profile-hero-bg.jpg"
            alt=""
            className="w-full h-full object-cover object-bottom opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#E11D48] via-[#E11D48]/55 to-[#E11D48]/85" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto pt-4 sm:pt-8 pb-5 sm:pb-12 text-center flex flex-col items-center px-4">
          <div className="inline-flex items-center gap-1.5 bg-[#881337] px-3 py-1 sm:px-4 sm:py-1.5 rounded-full font-sans text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#FFFDF5] mb-2.5 sm:mb-4 border border-white/15">
            <Crown size={12} className="text-[#FEF08A]" />
            <span>Leaders &amp; Founders</span>
          </div>

          <h1 className="font-arc-display text-white text-2xl sm:text-5xl md:text-[56px] leading-[1.08] max-w-3xl mb-2.5 sm:mb-4 font-black">
            Leaders &amp; Dhanda Owners
          </h1>

          <p className="text-white/90 text-[12.5px] sm:text-base max-w-md mx-auto font-normal leading-snug sm:leading-relaxed mb-4 sm:mb-6">
            Verified Amity club heads &amp; campus founders.
          </p>

          {/* Trigger Button to Open Modal */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="group inline-flex items-center gap-2 bg-[#FFFDF5] text-[#881337] hover:bg-[#FEF08A] font-arc-display font-black text-[11px] sm:text-sm uppercase tracking-wider px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-full shadow-[0_10px_24px_rgba(0,0,0,0.25)] transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <User size={15} className="stroke-[2.5]" />
            <span>Create Profile</span>
            <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#881337] text-white flex items-center justify-center group-hover:translate-x-1 transition-transform text-[11px]">
              →
            </span>
          </button>
        </div>

        <div className="scallop-bottom-cream"></div>
      </section>

      {/* 2. EXPLANATION / ACCESS RULES CARDS */}
      <div className="bg-[#FFFDF5] flex-1 py-10 sm:py-14 pb-28 md:pb-16 px-5 sm:px-12">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="font-sans text-[11px] font-bold text-[#E11D48] uppercase tracking-[0.18em] block mb-1.5">
              Verified Only
            </span>
            <h2 className="font-arc-display text-2xl sm:text-4xl text-[#000000] font-black tracking-tight">
              Who can join?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-8">
            
            {/* Box 1: Club Leaders */}
            <div className="bg-white rounded-[26px] p-6 border-2 border-black shadow-[5px_5px_0px_#000000] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#FFE4E6] text-[#E11D48] flex items-center justify-center text-xl shadow-sm border border-[#FECDD3]">
                    👑
                  </div>
                  <span className="bg-[#FFE4E6] text-[#881337] text-[10.5px] font-sans font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Club Leaders
                  </span>
                </div>
                <h3 className="font-arc-display text-xl font-black text-[#000000] mb-1.5">
                  Society Heads &amp; Leads
                </h3>
                <p className="font-sans text-sm text-[#475569] leading-relaxed mb-5 font-medium">
                  Post auditions &amp; manage recruitment.
                </p>
              </div>

              <div className="pt-3 border-t border-black/10 text-[11px] font-sans font-bold uppercase tracking-wider text-[#E11D48]">
                Requires Amity Lead Code
              </div>
            </div>

            {/* Box 2: Dhanda / Startup Founders */}
            <div className="bg-white rounded-[26px] p-6 border-2 border-black shadow-[5px_5px_0px_#000000] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#FEF08A] text-[#881337] flex items-center justify-center text-xl shadow-sm border border-[#FACC15]">
                    🚀
                  </div>
                  <span className="bg-[#FEF08A] text-[#881337] text-[10.5px] font-sans font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Dhanda Owners
                  </span>
                </div>
                <h3 className="font-arc-display text-xl font-black text-[#000000] mb-1.5">
                  Founders &amp; Freelancers
                </h3>
                <p className="font-sans text-sm text-[#475569] leading-relaxed mb-5 font-medium">
                  List your startup, stall, or side hustle.
                </p>
              </div>

              <div className="pt-3 border-t border-black/10 text-[11px] font-sans font-bold uppercase tracking-wider text-[#881337]">
                Requires Venture Proof
              </div>
            </div>

          </div>

          {/* Quick Info Box */}
          <div className="bg-[#FFF1F2] border-2 border-dashed border-[#E11D48]/35 rounded-2xl px-5 py-4 flex items-center justify-center gap-2.5 text-center max-w-xl mx-auto">
            <Lock size={16} className="text-[#E11D48] shrink-0" />
            <p className="font-sans text-xs sm:text-sm text-[#334155] font-semibold">
              Regular students? No login needed. Everything is free.
            </p>
          </div>

        </div>
      </div>

      {/* 3. PROFILE CREATION MODAL (Mobile Bottom Sheet / Desktop 2-Column Split) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end lg:items-center justify-center p-0 lg:p-6 overflow-hidden">
          
          {/* Backdrop Blur */}
          <div 
            className="fixed inset-0 bg-black/70 backdrop-blur-md transition-opacity animate-in fade-in"
            onClick={() => setIsModalOpen(false)}
          />

          {/* Sheet / Dialog Container */}
          <div className="relative w-full lg:max-w-3xl bg-[#FFFDF5] rounded-t-[28px] rounded-b-none lg:rounded-[32px] border-t-[3px] border-x-[3px] border-b-0 lg:border-[3px] border-black shadow-[0_-10px_35px_rgba(0,0,0,0.28)] lg:shadow-[10px_10px_0px_#000000] z-10 my-0 lg:my-4 animate-nav-pop grid grid-cols-1 lg:grid-cols-12 max-h-[90vh] overflow-y-auto no-scrollbar lg:overflow-visible">
            
            {/* Mobile Drag Handle Bar */}
            <div className="lg:hidden sticky top-0 z-20 flex justify-center pt-2.5 pb-1 bg-[#FFFDF5] rounded-t-[28px] col-span-1">
              <span className="w-11 h-1.5 rounded-full bg-black/15" />
            </div>

            {/* Top Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              aria-label="Close"
              className="absolute top-3.5 right-4 lg:top-4 lg:right-4 z-30 w-9 h-9 rounded-full bg-black/5 hover:bg-black/15 flex items-center justify-center text-black transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            {/* ================= LEFT COLUMN: Pixelated Art (Desktop only) ================= */}
            <div className="hidden lg:flex lg:col-span-5 bg-gradient-to-br from-[#881337] via-[#9F1239] to-[#E11D48] p-6 flex-col justify-between relative overflow-hidden border-r-2 border-black">
              
              {/* Pixelated 8-Bit Grid Mesh overlay */}
              <div 
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage: `
                    linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)
                  `,
                  backgroundSize: '16px 16px'
                }}
              />

              {/* Decorative Minecraft-like pixel blocks floating */}
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-[#FEF08A]/20 border-4 border-black/30 pointer-events-none" />
              <div className="absolute top-1/2 -right-6 w-16 h-16 bg-black/20 border-4 border-white/20 pointer-events-none" />

              {/* Top Left Badge */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="font-arc-mono text-[10px] font-black uppercase tracking-[0.2em] bg-black text-[#FEF08A] px-3 py-1 rounded-md border border-white/20 shadow-[2px_2px_0px_#000]">
                  PIXEL VAULT · 8-BIT
                </span>
                <span className="font-arc-mono text-[10px] text-white/70 uppercase">
                  VERIFIED ONLY
                </span>
              </div>

              {/* Center: Pixelated Banana Mascot & Placeholder Frame */}
              <div className="relative z-10 my-4 flex flex-col items-center text-center">
                
                {/* Minecraft-like Stepped Frame */}
                <div className="relative w-32 h-32 sm:w-36 sm:h-36 bg-[#FFFDF5] p-2.5 border-[4px] border-black shadow-[5px_5px_0px_#000000] flex flex-col items-center justify-center">
                  
                  {/* Subtle inner pixel pattern */}
                  <div 
                    className="absolute inset-2 opacity-15 pointer-events-none"
                    style={{
                      backgroundImage: 'radial-gradient(circle, #000 2px, transparent 2px)',
                      backgroundSize: '12px 12px'
                    }}
                  />

                  {/* Pixelated Mascot Image (rendering crisp pixels) */}
                  <div className="w-28 h-28 sm:w-32 sm:h-32 relative mb-2">
                    <Image 
                      src="/dia-banana.png" 
                      alt="Choto Bantu 8-bit" 
                      width={128} 
                      height={128}
                      className="w-full h-full object-contain filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)] [image-rendering:pixelated]"
                    />
                  </div>

                  <span className="font-arc-mono text-[10.5px] font-black uppercase text-black tracking-wider bg-[#FEF08A] px-2 py-0.5 border border-black rounded shadow-[1.5px_1.5px_0px_#000]">
                    CHOTO BANTU #001
                  </span>
                </div>

                <p className="font-sans text-xs text-white/90 mt-3 max-w-[200px] font-semibold">
                  Verified badges only.
                </p>
              </div>

              {/* Bottom Feature Pill */}
              <div className="relative z-10 pt-2 border-t border-white/20 flex items-center justify-between text-white/80 font-arc-mono text-[10.5px]">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck size={13} className="text-[#FEF08A]" />
                  <span>Amity Kolkata Registry</span>
                </span>
                <span className="font-bold text-white">2026 EDITION</span>
              </div>

            </div>

            {/* ================= RIGHT COLUMN: Centralized Content & Profile Form ================= */}
            <div className="lg:col-span-7 px-5 pt-2 pb-8 lg:p-6 flex flex-col justify-center items-center text-center">
              
              {/* Centralized AFTERCLASS Wordmark Mention */}
              <div className="w-full flex flex-col items-center mb-3 lg:mb-4">
                <span className="font-sans text-[10px] lg:text-[11px] font-bold text-[#E11D48] uppercase tracking-[0.2em] mb-0.5">
                  Official Onboarding
                </span>
                
                {/* Centralized Brand Mention */}
                <h2 className="font-arc-display text-3xl lg:text-5xl font-black text-black tracking-tight leading-none">
                  afterclass
                </h2>
                
                <span className="font-sans text-[11px] font-semibold text-black/55 uppercase tracking-wider mt-1">
                  for amity university kolkata
                </span>
              </div>

              <p className="text-xs lg:text-sm font-sans text-[#475569] max-w-sm font-medium mb-3.5 lg:mb-4">
                Enter your details to submit for review.
              </p>

              {/* Centralized Role Switcher: Club Leader vs Dhanda Owner */}
              <div className="w-full max-w-md grid grid-cols-2 gap-2.5 p-1.5 bg-black/5 rounded-2xl mb-5">
                <button
                  type="button"
                  onClick={() => setProfileType('club')}
                  className={`py-2.5 rounded-xl font-arc-display font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    profileType === 'club'
                      ? 'bg-[#E11D48] text-white shadow-sm'
                      : 'text-black/70 hover:text-black'
                  }`}
                >
                  <span>👑</span>
                  <span>Club Leader</span>
                </button>

                <button
                  type="button"
                  onClick={() => setProfileType('dhanda')}
                  className={`py-2.5 rounded-xl font-arc-display font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    profileType === 'dhanda'
                      ? 'bg-[#000000] text-white shadow-sm'
                      : 'text-black/70 hover:text-black'
                  }`}
                >
                  <span>🚀</span>
                  <span>Dhanda Owner</span>
                </button>
              </div>

              {/* Status Message Prompt */}
              {statusMsg && (
                <div className={`w-full max-w-md p-3.5 rounded-2xl mb-4 flex items-start gap-2.5 text-left text-xs sm:text-sm font-bold ${
                  statusMsg.type === 'error'
                    ? 'bg-rose-100 text-rose-800 border border-rose-300'
                    : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                }`}>
                  {statusMsg.type === 'error' ? <AlertCircle size={17} className="shrink-0 mt-0.5" /> : <CheckCircle2 size={17} className="shrink-0 mt-0.5" />}
                  <span>{statusMsg.text}</span>
                </div>
              )}

              {/* Form with Clean Centralized Width */}
              <form onSubmit={handleSubmit} className="w-full max-w-md space-y-3.5 text-left">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-arc-mono text-[10.5px] font-bold text-black uppercase tracking-wider mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Joydeep Das"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white border-2 border-black/20 rounded-xl px-3 py-2 text-xs font-medium focus:border-[#E11D48] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-arc-mono text-[10.5px] font-bold text-black uppercase tracking-wider mb-1">
                      {profileType === 'club' ? 'Club Designation *' : 'Founder Role *'}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={profileType === 'club' ? "e.g. President" : "e.g. Founder"}
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full bg-white border-2 border-black/20 rounded-xl px-3 py-2 text-xs font-medium focus:border-[#E11D48] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-arc-mono text-[10.5px] font-bold text-black uppercase tracking-wider mb-1">
                    {profileType === 'club' ? 'Society / Club Name *' : 'Dhanda / Venture Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={profileType === 'club' ? "e.g. Turing Tech Club" : "e.g. Wyrcan Studio"}
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    className="w-full bg-white border-2 border-black/20 rounded-xl px-3 py-2 text-xs font-medium focus:border-[#E11D48] outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-arc-mono text-[10.5px] font-bold text-black uppercase tracking-wider mb-1">
                      WhatsApp Number
                    </label>
                    <input
                      type="text"
                      placeholder="+91 98765 43210"
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      className="w-full bg-white border-2 border-black/20 rounded-xl px-3 py-2 text-xs font-medium focus:border-[#E11D48] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-arc-mono text-[10.5px] font-bold text-black uppercase tracking-wider mb-1">
                      Instagram Handle
                    </label>
                    <input
                      type="text"
                      placeholder="@venture_or_club"
                      value={formData.instagram}
                      onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
                      className="w-full bg-white border-2 border-black/20 rounded-xl px-3 py-2 text-xs font-medium focus:border-[#E11D48] outline-none"
                    />
                  </div>
                </div>

                {/* Buttons */}
                <div className="pt-2 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-5 py-2.5 rounded-xl font-arc-mono text-xs font-bold uppercase tracking-wider text-black/70 hover:text-black cursor-pointer"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 py-3 px-5 rounded-xl bg-[#E11D48] hover:bg-[#881337] disabled:opacity-60 text-white font-arc-display font-black text-xs sm:text-sm uppercase tracking-wider shadow-[3px_3px_0px_#000000] border-2 border-black active:translate-x-0.5 active:translate-y-0.5 cursor-pointer transition-all text-center"
                  >
                    {submitting ? 'Submitting...' : 'Verify & Submit →'}
                  </button>
                </div>

              </form>

            </div>

          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
