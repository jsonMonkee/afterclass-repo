'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import HeaderNav from './HeaderNav';
import DiaBanner from './DiaBanner';

export default function TopHeader() {
  const pathname = usePathname();
  const isCreatorsSubpage = pathname?.startsWith('/creators/');
  const hideBanner = pathname?.startsWith('/creators') || pathname?.startsWith('/clubs');

  if (isCreatorsSubpage) return null;

  return (
    <div className="relative w-full z-40 arc-grain-red">
      <HeaderNav />
      {!hideBanner && <DiaBanner />}
    </div>
  );
}

