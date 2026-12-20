const PREFIX = 'rm_';

export const STORAGE_KEYS = {
  savedLooks: `${PREFIX}saved_looks`,
  savedArticles: `${PREFIX}saved_articles`,
  recentlyViewed: `${PREFIX}recently_viewed`,
  searchHistory: `${PREFIX}search_history`,
  enquiries: `${PREFIX}enquiries`,
  demoReviews: `${PREFIX}demo_reviews`,
  consent: `${PREFIX}consent`,
  lookLab: `${PREFIX}look_lab`,
};

export function readStorage(key, fallback) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return fallback;
    }
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    return parsed === null || parsed === undefined ? fallback : parsed;
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return false;
    }
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeStorage(key) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}
