'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { notices as initialNotices } from '../data/amityData';
import { afterclassApi } from '../lib/api';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [savedItems, setSavedItems] = useState(new Set(['ev-1', 'op-2']));
  const [followedClubs, setFollowedClubs] = useState(new Set(['codeforge', 'rhythm-room']));
  const [searchQuery, setSearchQuery] = useState('');
  const [communityNotices, setCommunityNotices] = useState(initialNotices);

  // Hydrate from localStorage + live Afterclass-Super backend
  useEffect(() => {
    try {
      const localSaved = localStorage.getItem('afterclass_saved');
      if (localSaved) setSavedItems(new Set(JSON.parse(localSaved)));

      const localFollowed = localStorage.getItem('afterclass_followed');
      if (localFollowed) setFollowedClubs(new Set(JSON.parse(localFollowed)));

      const localNotices = localStorage.getItem('afterclass_notices');
      if (localNotices) {
        const parsed = JSON.parse(localNotices);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCommunityNotices(parsed);
        }
      }
    } catch (e) {
      console.error(e);
    }

    // Sync live notices from Afterclass-Super FastAPI backend (/api/v1/notices)
    let active = true;
    afterclassApi.getNotices()
      .then((res) => {
        if (!active || !res?.data?.length) return;
        const mapped = res.data.map((n) => ({
          id: n.id,
          title: n.title,
          content: n.excerpt || n.content || '',
          badge: n.badge || 'COMMUNITY UPDATE',
          source: 'Afterclass Team',
          date: n.date || '',
          timestamp: n.time || n.timestamp || '',
          pinned: Boolean(n.pinned),
          priority: n.pinned ? 'high' : 'normal',
        }));
        setCommunityNotices(mapped);
      })
      .catch(() => {
        // Keep local fallback notices if backend is unreachable
      });

    return () => {
      active = false;
    };
  }, []);

  const addCommunityNotice = ({ title, content, badge = 'COMMUNITY UPDATE', source = 'Afterclass Team', pinned = false }) => {
    const now = new Date();
    const date = now.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
    const timestamp = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });

    const entry = {
      id: `not-${Date.now()}`,
      title,
      content,
      badge,
      source,
      date,
      timestamp,
      pinned,
      priority: pinned ? 'high' : 'normal'
    };

    setCommunityNotices(prev => {
      const next = [entry, ...prev];
      try {
        localStorage.setItem('afterclass_notices', JSON.stringify(next));
      } catch (err) {}
      return next;
    });

    return entry;
  };

  const toggleSave = (id, e) => {
    e?.stopPropagation();
    setSavedItems(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        localStorage.setItem('afterclass_saved', JSON.stringify(Array.from(next)));
      } catch (err) {}
      return next;
    });
  };

  const toggleFollow = (clubId, e) => {
    e?.stopPropagation();
    setFollowedClubs(prev => {
      const next = new Set(prev);
      if (next.has(clubId)) next.delete(clubId);
      else next.add(clubId);
      try {
        localStorage.setItem('afterclass_followed', JSON.stringify(Array.from(next)));
      } catch (err) {}
      return next;
    });
  };

  return (
    <AppContext.Provider value={{
      savedItems,
      toggleSave,
      followedClubs,
      toggleFollow,
      searchQuery,
      setSearchQuery,
      communityNotices,
      addCommunityNotice
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    return {
      savedItems: new Set(),
      toggleSave: () => {},
      followedClubs: new Set(),
      toggleFollow: () => {},
      searchQuery: '',
      setSearchQuery: () => {},
      communityNotices: initialNotices,
      addCommunityNotice: () => {}
    };
  }
  return context;
}
