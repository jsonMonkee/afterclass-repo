'use client';

import { ClerkProvider, useAuth } from '@clerk/nextjs';
import { createContext, useCallback, useContext } from 'react';
import { apiFetch } from '../lib/api/client';

const TokenGetterContext = createContext(null);
const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

function TokenGetterBridge({ children }) {
  const { getToken } = useAuth();
  return <TokenGetterContext.Provider value={getToken}>{children}</TokenGetterContext.Provider>;
}

export function AppProviders({ children }) {
  if (!publishableKey) return <TokenGetterContext.Provider value={null}>{children}</TokenGetterContext.Provider>;
  return <ClerkProvider publishableKey={publishableKey}><TokenGetterBridge>{children}</TokenGetterBridge></ClerkProvider>;
}

export function useApiFetch() {
  const getToken = useContext(TokenGetterContext);
  return useCallback(async (path, options = {}) => {
    if (path.startsWith('http')) return fetch(path, options);
    return apiFetch(path, options, getToken);
  }, [getToken]);
}
