'use client';

import React, { useState } from 'react';
import { Calculator, IndianRupee } from 'lucide-react';

const NICHES = [
  { id: 'tech', label: 'Tech', cpv: 0.45, reachMult: 1.8 },
  { id: 'startups', label: 'Startups', cpv: 0.50, reachMult: 1.6 },
  { id: 'food', label: 'Food', cpv: 0.30, reachMult: 2.2 },
  { id: 'lifestyle', label: 'Lifestyle', cpv: 0.28, reachMult: 2.0 },
  { id: 'fashion', label: 'Fashion', cpv: 0.25, reachMult: 2.1 },
  { id: 'comedy', label: 'Comedy', cpv: 0.22, reachMult: 2.6 },
];

const CREATOR_SHARE = 0.80; // 80% creator, 20% Afterclass fee

export default function CreatorPayoutCalculator() {
  const [nicheId, setNicheId] = useState('tech');
  const [followers, setFollowers] = useState(5000);
  const [engagementRate, setEngagementRate] = useState(6);

  const activeNiche = NICHES.find((n) => n.id === nicheId) || NICHES[0];

  const engagementFactor = Math.max(0.5, engagementRate / 4);
  const estViews = Math.round(followers * activeNiche.reachMult * engagementFactor);
  const totalBudget = Math.round(estViews * activeNiche.cpv);
  const creatorPayout = Math.round(totalBudget * CREATOR_SHARE);
  const platformFee = totalBudget - creatorPayout;

  const formatINR = (val) =>
    new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(val);

  const formatViews = (val) => {
    if (val >= 1000000) return `${(val / 1000000).toFixed(1)}M`;
    if (val >= 1000) return `${(val / 1000).toFixed(1)}K`;
    return String(val);
  };

  return (
    <div className="bg-white rounded-2xl border-2 border-black shadow-[5px_5px_0px_#000000] p-4 sm:p-6 mb-8 text-left">
      {/* Compact Top Bar */}
      <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b-2 border-black">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-[#FEF08A] border-2 border-black flex items-center justify-center text-black shrink-0">
            <Calculator size={16} className="stroke-[2.6]" />
          </span>
          <h2 className="font-arc-display text-base sm:text-lg font-black text-black leading-none">
            Payout Planner
          </h2>
        </div>
        <span className="bg-black text-[#FEF08A] px-2.5 py-1 rounded-lg font-arc-mono text-[10px] font-black uppercase tracking-wider">
          ₹{activeNiche.cpv.toFixed(2)} / view
        </span>
      </div>

      {/* Niche Chips */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {NICHES.map((n) => {
          const active = n.id === nicheId;
          return (
            <button
              key={n.id}
              type="button"
              onClick={() => setNicheId(n.id)}
              className={`px-3 py-1 rounded-lg font-arc-display text-xs font-black border-2 border-black transition-all cursor-pointer ${
                active
                  ? 'bg-[#E11D48] text-white shadow-[2px_2px_0px_#000000] -translate-y-0.5'
                  : 'bg-[#FFFDF5] text-black hover:bg-[#FEF08A]'
              }`}
            >
              {n.label}
            </button>
          );
        })}
      </div>

      {/* Compact Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="font-arc-mono text-[11px] font-black uppercase text-black">
              Followers
            </label>
            <span className="font-arc-mono text-xs font-black bg-[#E0F2FE] border-2 border-black px-2 py-0.5 rounded-md">
              {formatINR(followers)}
            </span>
          </div>
          <input
            type="range"
            min={500}
            max={50000}
            step={500}
            value={followers}
            onChange={(e) => setFollowers(Number(e.target.value))}
            className="w-full accent-black cursor-pointer"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="font-arc-mono text-[11px] font-black uppercase text-black">
              30D Engagement
            </label>
            <span className="font-arc-mono text-xs font-black bg-[#FFE4E6] border-2 border-black px-2 py-0.5 rounded-md">
              {engagementRate.toFixed(1)}%
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={20}
            step={0.5}
            value={engagementRate}
            onChange={(e) => setEngagementRate(Number(e.target.value))}
            className="w-full accent-[#E11D48] cursor-pointer"
          />
        </div>
      </div>

      {/* Compact Neo-Brutal Output Strip */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <div className="rounded-xl bg-[#E0F2FE] border-2 border-black shadow-[3px_3px_0px_#000000] p-2.5 sm:p-3">
          <p className="font-arc-mono text-[9.5px] sm:text-[10px] font-black uppercase text-black/70">
            Est. Views
          </p>
          <p className="font-arc-display text-lg sm:text-xl font-black text-black mt-0.5">
            {formatViews(estViews)}
          </p>
        </div>

        <div className="rounded-xl bg-[#86EFAC] border-2 border-black shadow-[3px_3px_0px_#000000] p-2.5 sm:p-3">
          <p className="font-arc-mono text-[9.5px] sm:text-[10px] font-black uppercase text-black/70">
            Creator 80%
          </p>
          <p className="font-arc-display text-lg sm:text-xl font-black text-black mt-0.5 inline-flex items-center">
            <IndianRupee size={15} className="stroke-[2.8]" />
            {formatINR(creatorPayout)}
          </p>
        </div>

        <div className="rounded-xl bg-[#FEF08A] border-2 border-black shadow-[3px_3px_0px_#000000] p-2.5 sm:p-3">
          <p className="font-arc-mono text-[9.5px] sm:text-[10px] font-black uppercase text-black/70">
            Fee 20%
          </p>
          <p className="font-arc-display text-lg sm:text-xl font-black text-black mt-0.5 inline-flex items-center">
            <IndianRupee size={15} className="stroke-[2.8]" />
            {formatINR(platformFee)}
          </p>
        </div>
      </div>

      <p className="font-arc-mono text-[10px] font-bold text-black/65 mt-3 text-center uppercase tracking-wider">
        Total Budget: <span className="text-black font-black">₹{formatINR(totalBudget)}</span>
      </p>
    </div>
  );
}
