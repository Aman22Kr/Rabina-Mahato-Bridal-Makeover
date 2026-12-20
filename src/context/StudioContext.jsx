import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { STORAGE_KEYS, readStorage, writeStorage, removeStorage } from '../utils/storage.js';

const StudioContext = createContext(null);

export function StudioProvider({ children }) {
  const [savedLooks, setSavedLooks] = useState(() => readStorage(STORAGE_KEYS.savedLooks, []));
  const [savedArticles, setSavedArticles] = useState(() => readStorage(STORAGE_KEYS.savedArticles, []));
  const [recentlyViewed, setRecentlyViewed] = useState(() => readStorage(STORAGE_KEYS.recentlyViewed, []));
  const [searchHistory, setSearchHistory] = useState(() => readStorage(STORAGE_KEYS.searchHistory, []));
  const [enquiries, setEnquiries] = useState(() => readStorage(STORAGE_KEYS.enquiries, []));
  const [demoReviews, setDemoReviews] = useState(() => readStorage(STORAGE_KEYS.demoReviews, []));
  const [consent, setConsent] = useState(() => readStorage(STORAGE_KEYS.consent, 'unset'));
  const [cookieModalOpen, setCookieModalOpen] = useState(false);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.savedLooks, savedLooks);
  }, [savedLooks]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.savedArticles, savedArticles);
  }, [savedArticles]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.recentlyViewed, recentlyViewed);
  }, [recentlyViewed]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.searchHistory, searchHistory);
  }, [searchHistory]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.enquiries, enquiries);
  }, [enquiries]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.demoReviews, demoReviews);
  }, [demoReviews]);

  useEffect(() => {
    if (consent !== 'unset') {
      writeStorage(STORAGE_KEYS.consent, consent);
    }
  }, [consent]);

  const toggleSavedLook = useCallback((id) => {
    setSavedLooks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [id, ...prev]
    );
  }, []);

  const toggleSavedArticle = useCallback((slug) => {
    setSavedArticles((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [slug, ...prev]
    );
  }, []);

  const markLookViewed = useCallback((id) => {
    setRecentlyViewed((prev) => {
      const next = [id, ...prev.filter((item) => item !== id)];
      return next.slice(0, 8);
    });
  }, []);

  const addSearchTerm = useCallback((term) => {
    const clean = term.trim();
    if (!clean || clean.length < 2) return;
    setSearchHistory((prev) => {
      const next = [clean, ...prev.filter((t) => t.toLowerCase() !== clean.toLowerCase())];
      return next.slice(0, 8);
    });
  }, []);

  const clearSearchHistory = useCallback(() => {
    setSearchHistory([]);
  }, []);

  const addEnquiry = useCallback((entry) => {
    const record = {
      ...entry,
      id: `enq-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setEnquiries((prev) => [record, ...prev]);
    return record;
  }, []);

  const deleteEnquiry = useCallback((id) => {
    setEnquiries((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addDemoReview = useCallback((review) => {
    const record = {
      ...review,
      id: `demo-rev-${Date.now()}`,
      date: 'Just added (local demo)',
      isLocalDemo: true,
    };
    setDemoReviews((prev) => [record, ...prev]);
    return record;
  }, []);

  const clearAllLocalData = useCallback(() => {
    setSavedLooks([]);
    setSavedArticles([]);
    setRecentlyViewed([]);
    setSearchHistory([]);
    setEnquiries([]);
    setDemoReviews([]);
    setConsent('unset');
    Object.values(STORAGE_KEYS).forEach((key) => removeStorage(key));
  }, []);

  return (
    <StudioContext.Provider
      value={{
        savedLooks,
        savedArticles,
        recentlyViewed,
        searchHistory,
        enquiries,
        demoReviews,
        consent,
        cookieModalOpen,
        setCookieModalOpen,
        setConsent,
        toggleSavedLook,
        toggleSavedArticle,
        markLookViewed,
        addSearchTerm,
        clearSearchHistory,
        addEnquiry,
        deleteEnquiry,
        addDemoReview,
        clearAllLocalData,
      }}
    >
      {children}
    </StudioContext.Provider>
  );
}

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) {
    throw new Error('useStudio must be used inside StudioProvider');
  }
  return ctx;
}
