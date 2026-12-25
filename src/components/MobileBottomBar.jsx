'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Calendar, Users, Briefcase } from 'lucide-react';

function MoneyBagIcon({ size = 18, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 6h6l1.5-3h-9L9 6Z" />
      <path d="M9 6c-3.5 2-5 5.2-5 9a6 6 0 0 0 6 6h4a6 6 0 0 0 6-6c0-3.8-1.5-7-5-9" />
      <path d="M12 10v7" />
      <path d="M14 11.7c0-.95-.9-1.7-2-1.7s-2 .75-2 1.7.9 1.55 2 1.8c1.1.25 2 .85 2 1.8s-.9 1.7-2 1.7-2-.75-2-1.7" />
    </svg>
  );
}

const NAV_ITEMS = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/events', label: 'Events', icon: Calendar },
  { href: '/creators', label: 'Creators', icon: Users },
  { href: '/dhanda', label: 'Dhanda', icon: MoneyBagIcon },
  { href: '/opportunities', label: 'Work', icon: Briefcase, comingSoon: true }
];

export default function MobileBottomBar({ onOpenAi }) {
  const pathname = usePathname();
  const itemRefs = useRef([]);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, opacity: 0 });

  useEffect(() => {
    const updateIndicator = () => {
      const activeIndex = NAV_ITEMS.findIndex((item) => item.href === pathname);
      const activeEl = activeIndex >= 0 ? itemRefs.current[activeIndex] : null;
      if (activeEl) {
        setIndicator({
          left: activeEl.offsetLeft,
          width: activeEl.offsetWidth,
          opacity: 1
        });
      } else {
        setIndicator((prev) => ({ ...prev, opacity: 0 }));
      }
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [pathname]);

  return (
    <>
      {/* Bare Dia Banana AI Assistant Button floating above navbar */}
      <button
        onClick={onOpenAi}
        aria-label="Open AI Assistant"
        className="md:hidden fixed bottom-24 right-4 z-40 w-14 h-14 flex items-center justify-center hover:scale-110 active:scale-95 transition-transform cursor-pointer group"
      >
        <img
          src="/dia-banana.png"
          alt="Dia AI Assistant"
          className="w-full h-full object-contain drop-shadow-[0_4px_6px_rgba(0,0,0,0.35)]"
        />
      </button>

      {/* Centered Mobile Bottom Pill Navbar */}
      <div className="md:hidden fixed bottom-5 inset-x-0 z-40 flex items-center justify-center px-4 pointer-events-none">
        <div className="pointer-events-auto relative bg-[#FFFDF5] border-2 border-black rounded-full px-2 py-1.5 shadow-[4px_4px_0px_#000000] flex items-center gap-1 backdrop-blur-md">
          {/* Sliding Active Pill Indicator */}
          <span
            aria-hidden="true"
            className="absolute top-1.5 bottom-1.5 rounded-full bg-[#E11D48] shadow-xs pointer-events-none transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
            style={{
              width: `${indicator.width}px`,
              transform: `translateX(${indicator.left}px)`,
              left: 0,
              opacity: indicator.opacity
            }}
          />

          {NAV_ITEMS.map((item, idx) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                className={`relative z-10 flex flex-col items-center justify-center px-3.5 py-1.5 rounded-full transition-colors duration-200 select-none ${
                  isActive
                    ? 'text-white'
                    : 'text-black/75 hover:text-black'
                }`}
              >
                <Icon size={18} className="stroke-[2.2]" />
                <span className="font-arc-mono text-[9.5px] font-bold tracking-tight uppercase mt-0.5">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}

