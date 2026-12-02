import createCache from '@emotion/cache';

/**
 * One cache key for the build-time render and the browser. The browser cache adopts the
 * `<style data-emotion="css ...">` tags the prerender wrote into the page, so hydration reuses
 * them instead of inserting the same rules again.
 */
export const EMOTION_CACHE_KEY = 'css';

export const createEmotionCache = () => createCache({ key: EMOTION_CACHE_KEY });
