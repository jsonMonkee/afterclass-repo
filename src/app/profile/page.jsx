'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  AlertCircle,
  UploadCloud,
  X,
  ArrowLeft,
  Crown,
  Calendar,
  Store,
  User,
  ChevronDown,
  Check,
} from 'lucide-react';
import Footer from '../../components/Footer';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';

const CREATOR_NICHES = [
  'Lifestyle',
  'Fashion & Style',
  'Beauty & Skincare',
  'Food & Vlogging',
  'Comedy & Memes',
  'Tech & Gadgets',
  'Photography & Film',
  'Music & Dance',
  'Fitness & Sports',
  'Travel',
  'Education & Tips',
  'Gaming',
  'Art & Design',
  'Finance & Startups',
  'Other',
];

const TYPE_META = {
  club: {
    label: 'Creator',
    emoji: '✨',
    orgLabel: 'Instagram Handle / ID *',
    orgPlaceholder: 'e.g. @rohan.creates or instagram.com/rohan.creates',
    roleLabel: 'Followers Count *',
    rolePlaceholder: 'e.g. 12.5K',
    descPlaceholder: 'Short creator description / bio — what do you post or create?',
    accent: 'bg-[#E11D48] text-white',
    submitLabel: 'Submit Creator Profile',
  },
  event: {
    label: 'Event',
    emoji: '🎉',
    orgLabel: 'Event Title *',
    orgPlaceholder: 'e.g. Acoustic Unplugged Night',
    roleLabel: 'Host / Club Name *',
    rolePlaceholder: 'e.g. Music Society',
    descPlaceholder: 'Share what this event is about, prizes, or entry notes.',
    accent: 'bg-[#0284C7] text-white',
    submitLabel: 'Post Event Live',
  },
  dhanda: {
    label: 'Dhanda',
    emoji: '🚀',
    orgLabel: 'Dhanda / Brand Name *',
    orgPlaceholder: 'e.g. Wyrcan Studio',
    roleLabel: 'Founder Role *',
    rolePlaceholder: 'e.g. Founder',
    descPlaceholder: 'What do you sell or offer? Include pricing or delivery notes.',
    accent: 'bg-[#059669] text-white',
    submitLabel: 'Submit Dhanda for Review',
  },
};

export default function ProfilePage() {
  const [profileType, setProfileType] = useState('club'); // 'club' | 'event' | 'dhanda'
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    organization: '',
    whatsapp: '',
    email: '',
    instagram: '',
    category: 'Tech & Software',
    customCategory: '',
    description: '',
    openRoles: '',
    membersCount: '',
    tagline: '',
    avatar: '',
    whatsappGroup: '',
    eventDate: '',
    eventTime: '',
    eventVenue: '',
    eventBadge: '',
    priceRange: '',
    websiteUrl: '',
  });
  const [coverFile, setCoverFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState('');
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState('');
  const [selectedNiches, setSelectedNiches] = useState([]);
  const [nicheDropdownOpen, setNicheDropdownOpen] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const typeParam = params.get('type');
    if (typeParam === 'club' || typeParam === 'event' || typeParam === 'dhanda') {
      setProfileType(typeParam);
    }
  }, []);

  const meta = TYPE_META[profileType];

  const handleImageSelect = (e, kind) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setStatusMsg({ type: 'error', text: 'Please select a JPG, PNG, or WebP image.' });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setStatusMsg({ type: 'error', text: 'Image must be 5 MB or smaller.' });
      return;
    }
    setStatusMsg(null);
    const previewUrl = URL.createObjectURL(file);
    if (kind === 'cover') {
      if (coverPreview) URL.revokeObjectURL(coverPreview);
      setCoverFile(file);
      setCoverPreview(previewUrl);
    } else {
      if (logoPreview) URL.revokeObjectURL(logoPreview);
      setLogoFile(file);
      setLogoPreview(previewUrl);
    }
  };

  const clearImage = (kind) => {
    if (kind === 'cover') {
      if (coverPreview) URL.revokeObjectURL(coverPreview);
      setCoverFile(null);
      setCoverPreview('');
    } else {
      if (logoPreview) URL.revokeObjectURL(logoPreview);
      setLogoFile(null);
      setLogoPreview('');
    }
  };

  const uploadSubmissionImage = async (file, folder) => {
    if (!file) return null;
    if (!isSupabaseConfigured || !supabase) {
      throw new Error('Image storage is not configured.');
    }
    const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
    const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await supabase.storage.from('dhanda-media').upload(path, file, {
      cacheControl: '3600',
      upsert: false,
    });
    if (error) {
      throw new Error(`Could not upload ${folder.slice(0, -1)} image: ${error.message}`);
    }
    const { data } = supabase.storage.from('dhanda-media').getPublicUrl(path);
    if (!data?.publicUrl) {
      throw new Error(`Could not get public URL for uploaded ${folder.slice(0, -1)} image.`);
    }
    return data.publicUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.organization.trim()) {
      setStatusMsg({ type: 'error', text: 'Please fill in all required fields.' });
      return;
    }

    setSubmitting(true);
    setStatusMsg(null);

    if (isSupabaseConfigured && supabase) {
      let coverImageUrl = null;
      let logoUrl = null;
      try {
        [coverImageUrl, logoUrl] = await Promise.all([
          uploadSubmissionImage(coverFile, 'covers'),
          uploadSubmissionImage(logoFile, 'logos'),
        ]);
      } catch (uploadErr) {
        setSubmitting(false);
        setStatusMsg({
          type: 'error',
          text: uploadErr.message || 'Image upload failed. Please try again.',
        });
        return;
      }

      const { error } = await supabase.from('profile_submissions').insert([
        {
          profile_type: profileType,
          name: formData.name.trim(),
          role: formData.role.trim(),
          organization: formData.organization.trim(),
          whatsapp: formData.whatsapp.trim() || null,
          email: formData.email.trim().toLowerCase() || null,
          instagram: formData.instagram.trim() || null,
          category:
            formData.category === 'Other'
              ? formData.customCategory.trim() || 'Other'
              : formData.category || null,
          description: formData.description.trim() || null,
          open_roles: profileType === 'club' ? formData.openRoles.trim() || null : null,
          members_count:
            profileType === 'club' && formData.membersCount
              ? Number(formData.membersCount) || null
              : null,
          tagline: profileType === 'club' ? formData.tagline.trim() || null : null,
          avatar: profileType === 'club' ? formData.avatar.trim() || null : null,
          whatsapp_group: profileType === 'club' ? formData.whatsappGroup.trim() || null : null,
          event_date: profileType === 'event' ? formData.eventDate.trim() || null : null,
          event_time: profileType === 'event' ? formData.eventTime.trim() || null : null,
          event_venue: profileType === 'event' ? formData.eventVenue.trim() || null : null,
          event_badge: profileType === 'event' ? formData.eventBadge.trim() || null : null,
          price_range: profileType === 'dhanda' ? formData.priceRange.trim() || null : null,
          website_url: profileType === 'dhanda' ? formData.websiteUrl.trim() || null : null,
          cover_image_url: coverImageUrl,
          logo_url: logoUrl,
          passcode_used: null,
          status: profileType === 'event' ? 'approved' : 'pending',
        },
      ]);

      if (error) {
        console.error('Supabase insert error:', error);
        setSubmitting(false);
        setStatusMsg({
          type: 'error',
          text: `Could not submit right now: ${error.message}`,
        });
        return;
      }
    }

    clearImage('cover');
    clearImage('logo');
    setFormData({
      name: '',
      role: '',
      organization: '',
      whatsapp: '',
      instagram: '',
      category: 'Tech & Software',
      customCategory: '',
      description: '',
      openRoles: '',
      membersCount: '',
      tagline: '',
      avatar: '',
      whatsappGroup: '',
      eventDate: '',
      eventTime: '',
      eventVenue: '',
      eventBadge: '',
      priceRange: '',
    websiteUrl: '',
    });
    setSubmitting(false);
    setStatusMsg({
      type: 'success',
      text: 'Submitted for review! Once approved by the Afterclass team, it will appear live.',
    });
  };

  return (
    <div className="bg-[#E11D48] min-h-screen text-[#0F172A] flex flex-col font-sans selection:bg-[#FFFDF5] selection:text-[#E11D48]">

      {/* 1. HERO SECTION (Restored original design & blended background) */}
      <section className="arc-grain-red text-white pb-8 sm:pb-12 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <img
            src="/images/profile-hero-bg.jpg"
            alt=""
            className="w-full h-full object-cover object-bottom opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#E11D48] via-[#E11D48]/55 to-[#E11D48]/85" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto pt-3 sm:pt-6 pb-4 sm:pb-8 text-center flex flex-col items-center px-4">
          <div className="inline-flex items-center gap-1.5 bg-[#881337] px-3 py-1 sm:px-4 sm:py-1.5 rounded-full font-sans text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#FFFDF5] mb-2.5 sm:mb-3 border border-white/15">
            <Crown size={12} className="text-[#FEF08A]" />
            <span>Leaders &amp; Founders</span>
          </div>

          <h1 className="font-arc-display text-white text-2xl sm:text-5xl md:text-[52px] leading-[1.08] max-w-3xl mb-2 sm:mb-3 font-black">
            Leaders &amp; Dhanda Owners
          </h1>

          <p className="text-white/90 text-[12.5px] sm:text-base max-w-md mx-auto font-normal leading-snug sm:leading-relaxed mb-4 sm:mb-5">
            Verified Amity club heads &amp; campus founders.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <div
              className="inline-flex items-center gap-2 bg-[#FFFDF5] text-[#881337] font-arc-display font-black text-[11px] sm:text-sm uppercase tracking-wider px-5 sm:px-7 py-2.5 sm:py-3 rounded-full shadow-[0_10px_24px_rgba(0,0,0,0.25)] select-none"
            >
              <User size={15} className="stroke-[2.5]" />
              <span>Create Profile</span>
              <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#881337] text-white flex items-center justify-center text-[11px]">
                →
              </span>
            </div>

            <Link
              href="/clubs"
              className="inline-flex items-center gap-2 bg-[#881337]/80 hover:bg-[#881337] text-white border border-white/20 font-arc-display font-bold text-[11px] sm:text-sm uppercase tracking-wider px-5 py-2.5 sm:py-3 rounded-full transition-all duration-200 hover:scale-105 active:scale-95"
            >
              <span>Explore</span>
            </Link>
          </div>
        </div>

        <div className="scallop-bottom-cream"></div>
      </section>

      {/* 2. Clean Centered Landscape Form Page on Warm Cream */}
      <main id="submit-form" className="bg-[#FFFDF5] flex-1 pt-4 sm:pt-7 pb-24 md:pb-10 px-3.5 sm:px-8">
        <div className="max-w-xl lg:max-w-5xl mx-auto">

          {/* Neo-Brutalist Sticker Tabs */}
          <div className="max-w-md mx-auto grid grid-cols-3 gap-1.5 sm:gap-2 p-1 sm:p-1.5 bg-[#FFFDF5] border-2 border-[#881337] rounded-2xl shadow-[3px_3px_0px_#881337] sm:shadow-[4px_4px_0px_#881337] mb-4 sm:mb-6">
            {Object.entries(TYPE_META).map(([key, item]) => {
              const active = profileType === key;
              const TabIcon = key === 'club' ? Crown : key === 'event' ? Calendar : Store;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setProfileType(key);
                    setStatusMsg(null);
                  }}
                  className={`py-2.5 px-2 rounded-xl text-xs sm:text-sm font-arc-display font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer border-2 ${
                    active
                      ? `${item.accent} border-[#881337] shadow-[2px_2px_0px_#881337]`
                      : 'border-transparent text-[#881337]/75 hover:text-[#881337] hover:bg-[#FFF1F2]'
                  }`}
                >
                  <TabIcon size={15} className="stroke-[2.4] shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Feedback Banner */}
          {statusMsg && (
            <div
              className={`rounded-2xl p-4 mb-5 flex items-start gap-3 text-sm font-medium border ${
                statusMsg.type === 'error'
                  ? 'bg-rose-50 text-rose-800 border-rose-200'
                  : 'bg-emerald-50 text-emerald-800 border-emerald-200'
              }`}
            >
              {statusMsg.type === 'error' ? (
                <AlertCircle size={18} className="shrink-0 mt-0.5" />
              ) : (
                <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
              )}
              <div className="space-y-1">
                <p>{statusMsg.text}</p>
                {statusMsg.type === 'success' && (
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"
                  >
                    <ArrowLeft size={13} />
                    <span>Back to Afterclass</span>
                  </Link>
                )}
              </div>
            </div>
          )}

          {/* Clean Landscape Form directly on the cream background */}
          <form
            onSubmit={handleSubmit}
            className="p-0.5 sm:p-2 grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-10 items-start"
          >
            {/* LEFT COLUMN: Core Details */}
            <div className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-arc-mono text-[11px] font-black uppercase tracking-wider text-[#0F172A] mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Jethalal Das"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white border-2 border-black/80 focus:border-[#E11D48] rounded-xl px-3 py-2 sm:px-3.5 sm:py-2.5 text-sm font-medium text-[#0F172A] placeholder:text-slate-400 shadow-[2px_2px_0px_rgba(0,0,0,0.08)] focus:shadow-[3px_3px_0px_#E11D48] outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block font-arc-mono text-[11px] font-black uppercase tracking-wider text-[#0F172A] mb-1.5">
                    {meta.roleLabel}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={meta.rolePlaceholder}
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full bg-white border-2 border-black/80 focus:border-[#E11D48] rounded-xl px-3 py-2 sm:px-3.5 sm:py-2.5 text-sm font-medium text-[#0F172A] placeholder:text-slate-400 shadow-[2px_2px_0px_rgba(0,0,0,0.08)] focus:shadow-[3px_3px_0px_#E11D48] outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block font-arc-mono text-[11px] font-black uppercase tracking-wider text-[#0F172A] mb-1.5">
                  {meta.orgLabel}
                </label>
                <input
                  type="text"
                  required
                  placeholder={meta.orgPlaceholder}
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  className="w-full bg-white border-2 border-black/80 focus:border-[#E11D48] rounded-xl px-3 py-2 sm:px-3.5 sm:py-2.5 text-sm font-medium text-[#0F172A] placeholder:text-slate-400 shadow-[2px_2px_0px_rgba(0,0,0,0.08)] focus:shadow-[3px_3px_0px_#E11D48] outline-none transition-all"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block font-arc-mono text-[11px] font-black uppercase tracking-wider text-[#0F172A]">
                    {profileType === 'club' ? 'Creator Niches (Max 3)' : 'Category'}
                  </label>
                  {profileType === 'club' && (
                    <span className="font-arc-mono text-[10px] font-bold text-[#E11D48]">
                      {selectedNiches.length}/3 selected
                    </span>
                  )}
                </div>

                {profileType === 'club' ? (
                  <div className="relative space-y-2">
                    <button
                      type="button"
                      onClick={() => setNicheDropdownOpen((prev) => !prev)}
                      className="w-full bg-white border-2 border-black/80 hover:border-[#E11D48] rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#0F172A] shadow-[2px_2px_0px_#000000] flex items-center justify-between gap-2 transition-all cursor-pointer"
                    >
                      <span className={selectedNiches.length === 0 ? 'text-slate-400 font-medium' : 'text-[#0F172A]'}>
                        {selectedNiches.length >= 3
                          ? '3/3 niches selected'
                          : selectedNiches.length > 0
                            ? `${selectedNiches.length}/3 selected — add more`
                            : 'Select up to 3 niches...'}
                      </span>
                      <ChevronDown
                        size={17}
                        className={`text-black shrink-0 transition-transform duration-200 ${nicheDropdownOpen ? 'rotate-180 text-[#E11D48]' : ''}`}
                      />
                    </button>

                    {nicheDropdownOpen && (
                      <div className="absolute z-30 left-0 right-0 mt-1 bg-[#FFFDF5] border-2 border-black rounded-2xl shadow-[5px_5px_0px_#000000] p-2 max-h-60 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {CREATOR_NICHES.map((niche) => {
                          const isSelected = selectedNiches.includes(niche);
                          const isDisabled = !isSelected && selectedNiches.length >= 3;
                          return (
                            <button
                              key={niche}
                              type="button"
                              disabled={isDisabled}
                              onClick={() => {
                                const next = isSelected
                                  ? selectedNiches.filter((n) => n !== niche)
                                  : [...selectedNiches, niche];
                                setSelectedNiches(next);
                                setFormData({ ...formData, category: next.join(', ') });
                                if (next.length >= 3) setNicheDropdownOpen(false);
                              }}
                              className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-bold border-2 transition-all cursor-pointer text-left ${
                                isSelected
                                  ? 'bg-[#FEF08A] text-black border-black shadow-[2px_2px_0px_#000000]'
                                  : isDisabled
                                    ? 'bg-slate-100 text-slate-400 border-transparent cursor-not-allowed'
                                    : 'bg-white text-[#0F172A] border-black/15 hover:border-black hover:bg-[#FFF1F2]'
                              }`}
                            >
                              <span className="truncate">{niche}</span>
                              {isSelected && <Check size={13} className="stroke-[3] shrink-0 text-[#E11D48]" />}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {selectedNiches.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {selectedNiches.map((niche) => (
                          <span
                            key={niche}
                            className="inline-flex items-center gap-1.5 bg-[#FEF08A] text-[#0F172A] border-2 border-black rounded-full px-3 py-0.5 text-xs font-bold shadow-[2px_2px_0px_#000000]"
                          >
                            <span>{niche}</span>
                            <button
                              type="button"
                              aria-label={`Remove ${niche}`}
                              onClick={() => {
                                const next = selectedNiches.filter((n) => n !== niche);
                                setSelectedNiches(next);
                                setFormData({ ...formData, category: next.join(', ') });
                              }}
                              className="hover:text-[#E11D48] cursor-pointer"
                            >
                              <X size={12} className="stroke-[3]" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}

                    {selectedNiches.includes('Other') && (
                      <input
                        type="text"
                        placeholder="Specify your custom niche..."
                        value={formData.customCategory}
                        onChange={(e) => setFormData({ ...formData, customCategory: e.target.value })}
                        className="w-full bg-white border-2 border-black/80 focus:border-[#E11D48] rounded-xl px-3 py-2 sm:px-3.5 sm:py-2.5 text-sm font-medium text-[#0F172A] placeholder:text-slate-400 shadow-[2px_2px_0px_rgba(0,0,0,0.08)] focus:shadow-[3px_3px_0px_#E11D48] outline-none transition-all"
                      />
                    )}
                  </div>
                ) : (
                  <>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-white border-2 border-black/80 focus:border-[#E11D48] rounded-xl px-3 py-2 sm:px-3.5 sm:py-2.5 text-sm font-medium text-[#0F172A] shadow-[2px_2px_0px_rgba(0,0,0,0.08)] focus:shadow-[3px_3px_0px_#E11D48] outline-none transition-all"
                    >
                      <option value="Tech & Software">Tech &amp; Software</option>
                      <option value="Food & Bakery">Food &amp; Bakery</option>
                      <option value="Fashion & Merch">Fashion &amp; Merch</option>
                      <option value="Photography & Film">Photography &amp; Film</option>
                      <option value="EdTech & Tutoring">EdTech &amp; Tutoring</option>
                      <option value="Cultural">Cultural</option>
                      <option value="Music">Music</option>
                      <option value="Other">Other</option>
                    </select>
                    {formData.category === 'Other' && (
                      <input
                        type="text"
                        required
                        placeholder="Type your category (e.g. Sports, Gaming, Thrift)"
                        value={formData.customCategory}
                        onChange={(e) => setFormData({ ...formData, customCategory: e.target.value })}
                        className="mt-2.5 w-full bg-white border-2 border-black/80 focus:border-[#E11D48] rounded-xl px-3 py-2 sm:px-3.5 sm:py-2.5 text-sm font-medium text-[#0F172A] placeholder:text-slate-400 shadow-[2px_2px_0px_rgba(0,0,0,0.08)] focus:shadow-[3px_3px_0px_#E11D48] outline-none transition-all"
                      />
                    )}
                  </>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    Short Description
                  </label>
                  <span
                    className={`text-[11px] font-semibold tabular-nums ${
                      formData.description.length >= 200 ? 'text-[#E11D48]' : 'text-slate-400'
                    }`}
                  >
                    {formData.description.length}/200
                  </span>
                </div>
                <textarea
                  rows={3}
                  maxLength={200}
                  placeholder={meta.descPlaceholder}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value.slice(0, 200) })
                  }
                  className="w-full bg-slate-50/70 focus:bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#E11D48] focus:ring-2 focus:ring-[#E11D48]/10 outline-none transition-all resize-none"
                />
              </div>
            </div>

            {/* RIGHT COLUMN: Type-Specific Fields, Contact & Submit */}
            <div className="flex flex-col justify-between gap-4 lg:border-l lg:border-slate-100 lg:pl-8">
              <div className="space-y-4">
                {profileType === 'club' && (
              <div className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <div className="sm:col-span-3">
                    <label className="block font-arc-mono text-[11px] font-black uppercase tracking-wider text-[#0F172A] mb-1.5">
                      1-Line Tagline
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Code, build, ship, repeat."
                      value={formData.tagline}
                      onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                      className="w-full bg-white border-2 border-black/80 focus:border-[#E11D48] rounded-xl px-3 py-2 sm:px-3.5 sm:py-2.5 text-sm font-medium text-[#0F172A] placeholder:text-slate-400 shadow-[2px_2px_0px_rgba(0,0,0,0.08)] focus:shadow-[3px_3px_0px_#E11D48] outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block font-arc-mono text-[11px] font-black uppercase tracking-wider text-[#0F172A] mb-1.5">
                      Currently Recruiting Roles
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Frontend Dev, UI/UX Lead"
                      value={formData.openRoles}
                      onChange={(e) => setFormData({ ...formData, openRoles: e.target.value })}
                      className="w-full bg-white border-2 border-black/80 focus:border-[#E11D48] rounded-xl px-3 py-2 sm:px-3.5 sm:py-2.5 text-sm font-medium text-[#0F172A] placeholder:text-slate-400 shadow-[2px_2px_0px_rgba(0,0,0,0.08)] focus:shadow-[3px_3px_0px_#E11D48] outline-none transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-arc-mono text-[11px] font-black uppercase tracking-wider text-[#0F172A] mb-1.5">
                    WhatsApp Group Invite Link
                  </label>
                  <input
                    type="url"
                    placeholder="https://chat.whatsapp.com/..."
                    value={formData.whatsappGroup}
                    onChange={(e) => setFormData({ ...formData, whatsappGroup: e.target.value })}
                    className="w-full bg-white border-2 border-black/80 focus:border-[#E11D48] rounded-xl px-3 py-2 sm:px-3.5 sm:py-2.5 text-sm font-medium text-[#0F172A] placeholder:text-slate-400 shadow-[2px_2px_0px_rgba(0,0,0,0.08)] focus:shadow-[3px_3px_0px_#E11D48] outline-none transition-all"
                  />
                </div>
              </div>
            )}

            {profileType === 'event' && (
              <div className="pt-4 border-t border-slate-100 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-arc-mono text-[11px] font-black uppercase tracking-wider text-[#0F172A] mb-1.5">
                      Event Date *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Fri, 20 Nov"
                      value={formData.eventDate}
                      onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                      className="w-full bg-slate-50/70 focus:bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/10 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block font-arc-mono text-[11px] font-black uppercase tracking-wider text-[#0F172A] mb-1.5">
                      Start Time *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 4:00 PM"
                      value={formData.eventTime}
                      onChange={(e) => setFormData({ ...formData, eventTime: e.target.value })}
                      className="w-full bg-slate-50/70 focus:bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/10 outline-none transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-arc-mono text-[11px] font-black uppercase tracking-wider text-[#0F172A] mb-1.5">
                    Venue / Location *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Main Auditorium, Amity Kolkata"
                    value={formData.eventVenue}
                    onChange={(e) => setFormData({ ...formData, eventVenue: e.target.value })}
                    className="w-full bg-slate-50/70 focus:bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/10 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block font-arc-mono text-[11px] font-black uppercase tracking-wider text-[#0F172A] mb-1.5">
                    Badge / Highlight (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. FREE ENTRY, FLAGSHIP, PRIZES ₹50K"
                    value={formData.eventBadge}
                    onChange={(e) => setFormData({ ...formData, eventBadge: e.target.value })}
                    className="w-full bg-slate-50/70 focus:bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/10 outline-none transition-all"
                  />
                </div>
              </div>
            )}

            {profileType === 'dhanda' && (
              <div className="pt-4 border-t border-slate-100 space-y-4">
                <div>
                  <label className="block font-arc-mono text-[11px] font-black uppercase tracking-wider text-[#0F172A] mb-1.5">
                    Price Range
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. ₹90 - ₹280 or Contact"
                    value={formData.priceRange}
                    onChange={(e) => setFormData({ ...formData, priceRange: e.target.value })}
                    className="w-full bg-slate-50/70 focus:bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/10 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block font-arc-mono text-[11px] font-black uppercase tracking-wider text-[#0F172A] mb-1.5">
                    Website / Store / Portfolio Link (Optional)
                  </label>
                  <input
                    type="url"
                    placeholder="https://yourstore.com or linktr.ee/..."
                    value={formData.websiteUrl}
                    onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                    className="w-full bg-slate-50/70 focus:bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/10 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block font-arc-mono text-[11px] font-black uppercase tracking-wider text-[#0F172A] mb-1.5">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. hello@yourstore.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-50/70 focus:bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/10 outline-none transition-all"
                  />
                </div>
              </div>
            )}

            {/* Shared Media Upload (Synced ratios per type: Creator 1:1 or 4:5, Event 4:5, Dhanda 16:9 + 1:1 Logo) */}
            <div className="pt-4 border-t border-slate-100 lg:border-t-0 lg:pt-0">
              {profileType === 'club' ? (
                <div className="w-full sm:max-w-[240px]">
                  <label className="block font-arc-mono text-[11px] font-black uppercase tracking-wider text-[#0F172A] mb-1.5">
                    Creator Photo (1:1 or 4:5)
                  </label>
                  {/* Mobile compact horizontal uploader / Desktop vertical preview */}
                  <div className="relative w-full sm:aspect-[4/5] rounded-2xl border-2 border-dashed border-black/40 bg-white overflow-hidden flex items-center sm:justify-center hover:border-[#E11D48] transition-colors p-3 sm:p-0 gap-3 sm:gap-0 shadow-[2px_2px_0px_rgba(0,0,0,0.06)]">
                    {logoPreview ? (
                      <>
                        <img
                          src={logoPreview}
                          alt="Creator photo preview"
                          className="w-16 h-20 sm:w-full sm:h-full rounded-xl sm:rounded-none object-cover object-top shrink-0 border border-black/15 sm:border-0"
                        />
                        <div className="flex-1 sm:hidden min-w-0">
                          <p className="font-arc-display text-xs font-black text-[#0F172A]">Photo added</p>
                          <p className="text-[11px] text-slate-500">Tap × to change</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => clearImage('logo')}
                          aria-label="Remove creator photo"
                          className="sm:absolute sm:top-2 sm:right-2 w-7 h-7 rounded-full bg-black/80 hover:bg-[#E11D48] text-white flex items-center justify-center cursor-pointer transition-colors shrink-0"
                        >
                          <X size={14} />
                        </button>
                      </>
                    ) : (
                      <label className="w-full h-full flex flex-row sm:flex-col items-center sm:justify-center gap-3 sm:gap-1 cursor-pointer sm:p-4 text-left sm:text-center">
                        <span className="w-11 h-11 sm:w-auto sm:h-auto rounded-xl sm:rounded-none bg-[#FFF1F2] sm:bg-transparent flex items-center justify-center shrink-0">
                          <UploadCloud size={22} className="text-[#E11D48]" />
                        </span>
                        <div className="min-w-0">
                          <span className="block text-xs font-bold text-[#0F172A]">Upload 1:1 or 4:5 photo</span>
                          <span className="block text-[11px] text-slate-400">JPG, PNG or WebP · Max 5 MB</span>
                        </div>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          onChange={(e) => handleImageSelect(e, 'logo')}
                          className="sr-only"
                        />
                      </label>
                    )}
                  </div>
                  <p className="mt-2.5 text-[11px] font-semibold text-[#881337] bg-[#FFF1F2] border border-[#E11D48]/30 rounded-xl px-3 py-2 leading-snug">
                    Please enter accurate follower counts. Accounts submitting fake or wrong followers will be blacklisted.
                  </p>
                </div>
              ) : profileType === 'event' ? (
                <div className="w-full sm:max-w-[240px]">
                  <label className="block font-arc-mono text-[11px] font-black uppercase tracking-wider text-[#0F172A] mb-1.5">
                    Event Poster (4:5)
                  </label>
                  <div className="relative w-full sm:aspect-[4/5] rounded-2xl border-2 border-dashed border-black/40 bg-white overflow-hidden flex items-center sm:justify-center hover:border-[#0284C7] transition-colors p-3 sm:p-0 gap-3 sm:gap-0 shadow-[2px_2px_0px_rgba(0,0,0,0.06)]">
                    {coverPreview ? (
                      <>
                        <img
                          src={coverPreview}
                          alt="Event poster preview"
                          className="w-16 h-20 sm:w-full sm:h-full rounded-xl sm:rounded-none object-cover shrink-0 border border-black/15 sm:border-0"
                        />
                        <div className="flex-1 sm:hidden min-w-0">
                          <p className="font-arc-display text-xs font-black text-[#0F172A]">Poster added</p>
                          <p className="text-[11px] text-slate-500">Tap × to change</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => clearImage('cover')}
                          aria-label="Remove event poster"
                          className="sm:absolute sm:top-2 sm:right-2 w-7 h-7 rounded-full bg-black/80 hover:bg-[#E11D48] text-white flex items-center justify-center cursor-pointer transition-colors shrink-0"
                        >
                          <X size={14} />
                        </button>
                      </>
                    ) : (
                      <label className="w-full h-full flex flex-row sm:flex-col items-center sm:justify-center gap-3 sm:gap-1 cursor-pointer sm:p-4 text-left sm:text-center">
                        <span className="w-11 h-11 sm:w-auto sm:h-auto rounded-xl sm:rounded-none bg-[#E0F2FE] sm:bg-transparent flex items-center justify-center shrink-0">
                          <UploadCloud size={22} className="text-[#0284C7]" />
                        </span>
                        <div className="min-w-0">
                          <span className="block text-xs font-bold text-[#0F172A]">Upload 4:5 poster</span>
                          <span className="block text-[11px] text-slate-400">JPG, PNG or WebP · Max 5 MB</span>
                        </div>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          onChange={(e) => handleImageSelect(e, 'cover')}
                          className="sr-only"
                        />
                      </label>
                    )}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
                  <div className="sm:col-span-2">
                    <label className="block font-arc-mono text-[11px] font-black uppercase tracking-wider text-[#0F172A] mb-1.5">
                      Cover Banner (16:9)
                    </label>
                    <div className="relative aspect-video w-full rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/70 overflow-hidden flex items-center justify-center hover:border-[#E11D48]/60 transition-colors">
                      {coverPreview ? (
                        <>
                          <img src={coverPreview} alt="Cover preview" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => clearImage('cover')}
                            aria-label="Remove cover image"
                            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/75 hover:bg-[#E11D48] text-white flex items-center justify-center cursor-pointer transition-colors"
                          >
                            <X size={14} />
                          </button>
                        </>
                      ) : (
                        <label className="w-full h-full flex flex-col items-center justify-center gap-1 cursor-pointer p-3 text-center">
                          <UploadCloud size={22} className="text-[#E11D48]" />
                          <span className="text-xs font-semibold text-slate-700">Upload 16:9 cover</span>
                          <span className="text-[11px] text-slate-400">JPG, PNG or WebP · Max 5 MB</span>
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            onChange={(e) => handleImageSelect(e, 'cover')}
                            className="sr-only"
                          />
                        </label>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-center sm:items-start">
                    <label className="block font-arc-mono text-[11px] font-black uppercase tracking-wider text-[#0F172A] mb-1.5">
                      {profileType === 'club' ? 'Club Logo (1:1)' : 'Logo (1:1)'}
                    </label>
                    <div className={`relative aspect-square w-28 sm:w-full max-w-[128px] ${profileType === 'club' ? 'rounded-2xl' : 'rounded-full'} border-2 border-dashed border-slate-200 bg-slate-50/70 overflow-hidden flex items-center justify-center hover:border-[#E11D48]/60 transition-colors`}>
                      {logoPreview ? (
                        <>
                          <img src={logoPreview} alt="Logo preview" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => clearImage('logo')}
                            aria-label="Remove logo"
                            className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/75 hover:bg-[#E11D48] text-white flex items-center justify-center cursor-pointer transition-colors"
                          >
                            <X size={12} />
                          </button>
                        </>
                      ) : (
                        <label className="w-full h-full flex flex-col items-center justify-center gap-0.5 cursor-pointer p-2 text-center">
                          <UploadCloud size={18} className="text-[#E11D48]" />
                          <span className="text-[11px] font-semibold text-slate-700">1:1 Logo</span>
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            onChange={(e) => handleImageSelect(e, 'logo')}
                            className="sr-only"
                          />
                        </label>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Section 3: Contact */}
            <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-arc-mono text-[11px] font-black uppercase tracking-wider text-[#0F172A] mb-1.5">
                  WhatsApp Number
                </label>
                <input
                  type="text"
                  placeholder="+91 98765 43210"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  className="w-full bg-white border-2 border-black/80 focus:border-[#E11D48] rounded-xl px-3 py-2 sm:px-3.5 sm:py-2.5 text-sm font-medium text-[#0F172A] placeholder:text-slate-400 shadow-[2px_2px_0px_rgba(0,0,0,0.08)] focus:shadow-[3px_3px_0px_#E11D48] outline-none transition-all"
                />
              </div>
              {profileType !== 'club' && (
                <div>
                  <label className="block font-arc-mono text-[11px] font-black uppercase tracking-wider text-[#0F172A] mb-1.5">
                    Instagram Handle
                  </label>
                  <input
                    type="text"
                    placeholder="@your_handle"
                    value={formData.instagram}
                    onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
                    className="w-full bg-white border-2 border-black/80 focus:border-[#E11D48] rounded-xl px-3 py-2 sm:px-3.5 sm:py-2.5 text-sm font-medium text-[#0F172A] placeholder:text-slate-400 shadow-[2px_2px_0px_rgba(0,0,0,0.08)] focus:shadow-[3px_3px_0px_#E11D48] outline-none transition-all"
                  />
                </div>
              )}
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-5 rounded-2xl bg-[#E11D48] hover:bg-[#BE123C] disabled:opacity-60 text-white font-arc-display font-black uppercase tracking-wide text-sm border-2 border-black shadow-[4px_4px_0px_#000000] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#000000] active:translate-y-0.5 active:shadow-[2px_2px_0px_#000000] transition-all cursor-pointer"
              >
                {submitting ? 'Submitting...' : meta.submitLabel}
              </button>
              <p className="text-[11px] text-slate-400 text-center mt-2.5">
                Every submission is reviewed in the Afterclass Super Admin panel before going live.
              </p>
            </div>
            </div>
            </div>
          </form>

        </div>
      </main>

      <div className="hidden md:block">
        <Footer />
      </div>
    </div>
  );
}
