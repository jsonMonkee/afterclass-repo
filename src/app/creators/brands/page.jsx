'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Mail, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import BounceCards from '../../../components/BounceCards';
import { supabase, isSupabaseConfigured } from '../../../lib/supabase';

const BRAND_COLLAB_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=600&q=80',
    alt: 'Reel Shoutouts',
  },
  {
    src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80',
    alt: 'Event Coverage',
  },
  {
    src: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=600&q=80',
    alt: 'Brand Deals',
  },
];

export default function BrandsAndPrPage() {
  const [form, setForm] = useState({
    brandName: '',
    contact: '',
    niche: 'Food & Cafes',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handlePrSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    if (!form.brandName.trim() || !form.contact.trim()) {
      setStatus({ type: 'error', text: 'Please enter your brand name and contact info.' });
      return;
    }
    setSubmitting(true);
    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.from('brand_campaigns').insert([
          {
            brand_name: form.brandName.trim(),
            contact: form.contact.trim(),
            niche: form.niche,
            notes: form.notes.trim() || null,
            status: 'new',
          },
        ]);
        if (error) throw error;
      }
      setStatus({ type: 'success', text: 'PR request submitted! We will reach out shortly.' });
      setForm({ brandName: '', contact: '', niche: 'Food & Cafes', notes: '' });
    } catch (err) {
      setStatus({ type: 'error', text: err?.message || 'Could not submit request. Please try emailing us.' });
    } finally {
      setSubmitting(false);
    }
  };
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
      <div className="max-w-4xl mx-auto px-4 sm:px-8 pt-6 pb-28">
        {/* Back Button Header (no navbar) */}
        <div className="flex items-center justify-between gap-4 mb-6 sm:mb-8">
          <Link
            href="/creators"
            className="inline-flex items-center gap-2 bg-white hover:bg-[#E0F2FE] text-[#0369A1] font-arc-display text-xs sm:text-sm font-bold px-4 py-2 rounded-2xl border-2 border-[#0369A1] shadow-[3px_3px_0px_#0369A1] hover:-translate-y-0.5 transition-all"
          >
            <ArrowLeft size={16} className="stroke-[2.5]" />
            <span>Back</span>
          </Link>
          <span className="font-arc-mono text-[10px] font-black uppercase tracking-widest text-[#0369A1] bg-[#E0F2FE] border border-[#0369A1]/30 px-3 py-1 rounded-full">
            Brands &amp; PR
          </span>
        </div>

        <div className="text-center mb-8">
          <h1 className="font-arc-display text-3xl sm:text-4xl font-black text-[#0F172A] tracking-tight">
            Brands &amp;{' '}
            <span
              className="text-[#0284C7] font-bold text-[1.2em] leading-none"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              PR Collabs
            </span>
          </h1>
          <p className="font-sans text-xs sm:text-sm text-[#475569] mt-1.5 max-w-md mx-auto">
            Partner with Amity Kolkata student creators for reels, launches, cafes, and campus campaigns.
          </p>
        </div>

        {/* Interactive BounceCards Fan (matching Home page) */}
        <div className="w-full flex flex-col items-center justify-center py-2 mb-8 overflow-visible">
          <BounceCards
            images={BRAND_COLLAB_IMAGES}
            containerWidth={460}
            containerHeight={260}
            cardSize={180}
            spread={90}
            rotation={10}
            arc={-10}
            pushDistance={120}
            hoverScale={1.08}
            bounciness={0.65}
            borderColor="#FFFDF5"
            radius={22}
            shadow
            enableHover
          />
          <div className="flex flex-wrap items-center justify-center gap-2 mt-2">
            {['Reel Shoutouts', 'Event Coverage', 'Brand Deals'].map((label) => (
              <span
                key={label}
                className="px-3 py-1 rounded-full bg-white border border-black/15 font-arc-display text-xs font-bold text-[#0F172A] shadow-xs"
              >
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[26px] border-2 border-black shadow-[5px_5px_0px_#000000] p-5 sm:p-8 text-left">
          <div className="text-center mb-5">
            <span className="inline-block font-arc-mono text-[10px] font-black uppercase tracking-widest bg-[#E0F2FE] text-[#0369A1] px-3 py-1 rounded-full border border-[#0369A1]/30 mb-2">
              Brands &amp; Creators PR
            </span>
            <h3 className="font-arc-display text-xl sm:text-2xl font-black text-[#0F172A]">
              Submit your PR request
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#475569] mt-1 max-w-md mx-auto">
              Share your campaign, event, or shoutout details and we&apos;ll match you with Amity creators.
            </p>
          </div>

          {status && (
            <div
              className={`mb-4 rounded-xl p-3 text-xs font-bold flex items-center gap-2 border-2 ${
                status.type === 'success'
                  ? 'bg-emerald-50 text-emerald-900 border-emerald-500'
                  : 'bg-rose-50 text-rose-900 border-rose-500'
              }`}
            >
              {status.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
              <span>{status.text}</span>
            </div>
          )}

          <form onSubmit={handlePrSubmit} className="space-y-3.5 max-w-xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block font-arc-mono text-[10.5px] font-black uppercase tracking-wider text-black mb-1">
                  Brand / Creator Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Brew & Bites Cafe"
                  value={form.brandName}
                  onChange={(e) => setForm({ ...form, brandName: e.target.value })}
                  className="w-full bg-white border-2 border-black/80 focus:border-[#E11D48] rounded-xl px-3 py-2 text-sm font-medium outline-none transition-all"
                />
              </div>
              <div>
                <label className="block font-arc-mono text-[10.5px] font-black uppercase tracking-wider text-black mb-1">
                  WhatsApp or Email *
                </label>
                <input
                  type="text"
                  required
                  placeholder="+91... or email@brand.com"
                  value={form.contact}
                  onChange={(e) => setForm({ ...form, contact: e.target.value })}
                  className="w-full bg-white border-2 border-black/80 focus:border-[#E11D48] rounded-xl px-3 py-2 text-sm font-medium outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block font-arc-mono text-[10.5px] font-black uppercase tracking-wider text-black mb-1">
                Campaign Niche
              </label>
              <select
                value={form.niche}
                onChange={(e) => setForm({ ...form, niche: e.target.value })}
                className="w-full bg-white border-2 border-black/80 focus:border-[#E11D48] rounded-xl px-3 py-2 text-sm font-medium outline-none transition-all cursor-pointer"
              >
                <option>Food &amp; Cafes</option>
                <option>Tech &amp; SaaS</option>
                <option>Fashion &amp; Beauty</option>
                <option>Startups &amp; Finance</option>
                <option>Events &amp; Fests</option>
                <option>Comedy &amp; Lifestyle</option>
              </select>
            </div>

            <div>
              <label className="block font-arc-mono text-[10.5px] font-black uppercase tracking-wider text-black mb-1">
                Campaign Details
              </label>
              <textarea
                rows={3}
                placeholder="What do you want to promote? Any preferred timeline or budget?"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full bg-white border-2 border-black/80 focus:border-[#E11D48] rounded-xl px-3 py-2 text-sm font-medium outline-none transition-all resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#E11D48] hover:bg-[#BE123C] disabled:opacity-60 text-white font-arc-display text-sm font-black px-7 py-3 rounded-2xl border-2 border-black shadow-[4px_4px_0px_#000000] hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Send size={15} className="stroke-[2.5]" />
                <span>{submitting ? 'Sending...' : 'Submit PR Request'}</span>
              </button>
              <a
                href="mailto:theafterclasscommunity@gmail.com?subject=PR%20%2F%20Collab%20Request"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-[#E0F2FE] hover:bg-[#BAE6FD] text-[#0369A1] font-sans text-xs font-bold px-4 py-3 rounded-2xl border-2 border-[#0369A1]/30 transition-colors"
              >
                <Mail size={14} className="stroke-[2.4]" />
                <span>theafterclasscommunity@gmail.com</span>
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
